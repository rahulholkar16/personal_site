pipeline {
    agent {
        label 'dev'
    }

    stages {
        stage ('Clone Repository') {
            steps {
                git url: 'https://github.com/rahulholkar16/personal_site.git',
                branch: 'main'
            }
        }

        stage ('Security Scans') {
            parallel {
                stage ('Gitleaks Scan') {
                    steps {
                        sh 'gitleaks detect --source . --report-path=gitleaks-report.json --report-format=json'
                    }
                }

                stage ('SonarQube Scan') {
                    steps {
                        script {
                            def scannerHome = tool 'sonar-scanner'

                            withSonarQubeEnv('SonarQube') {
                                sh "${scannerHome}/bin/sonar-scanner"
                            }
                        }
                    }
                }
            }
        }

        stage('SonarQube Quality Gate') {
            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage ('Build Docker Image') {
            steps {
                sh '''
                    rm -rf ./out
                    docker build --target export --output type=local,dest=./out .
                '''
            }
        }

        stage ('Verify Build') {
            steps {
                sh 'test -f out/index.html'
                sh 'ls -lah out/'
            }
        }

        // AWS configuration using IAM role
        stage ('Terraform Init') {
            steps {
                dir ('infra') {
                    withCredentials([file(credentialsId: 'terraform-backend-config', variable: 'TF_BACKEND_CONFIG')]) {
                        sh 'terraform init -input=false -backend-config=$TF_BACKEND_CONFIG'
                    }
                }
            }
        }

        stage ('Terraform Plan') {
            steps {
                dir ('infra') {
                    withCredentials([string(credentialsId: 'bucket_name', variable: 'BUCKET_NAME')]) {
                        sh 'terraform plan -var="bucket_name=${BUCKET_NAME}" -out=tfplan'
                    }
                }
            }
        }

        stage ('Terraform Apply') {
            steps {
                dir ('infra') {
                    withCredentials([string(credentialsId: 'bucket_name', variable: 'BUCKET_NAME')]) {
                        sh 'terraform apply tfplan'
                    }
                }
            }
        }
    }

    post {
        failure {
            mail to: 'dev.rahul.code@gmail.com',
                 subject: "Build Failed in Jenkins: ${currentBuild.fullDisplayName}",
                 body: "Something is wrong with ${env.BUILD_URL}"
        }

        success {
            mail to: 'dev.rahul.code@gmail.com',
                 subject: "Build Successful in Jenkins: ${currentBuild.fullDisplayName}",
                 body: "Check the build details at ${env.BUILD_URL}"
        }      
    }
}
