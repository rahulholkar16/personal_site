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

                stage ('Trivy Scan') {
                    steps {
                        sh 'trivy fs --scanners vuln --severity HIGH,CRITICAL --exit-code 1 --skip-dirs out --skip-dirs infra/.terraform --format json --output trivy-report.json .'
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
                    docker buildx build --target builder --load -t personal_site:latest .
                '''
            }
        }

        stage ('Trivy Docker Image Scan') {
            steps {
                sh 'trivy image --scanners vuln --severity CRITICAL --exit-code 1 --format json --output trivy-image-report.json personal_site:latest'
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
                        sh 'terraform apply tfplan || true'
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

        always {
            archiveArtifacts artifacts: 'gitleaks-report.json, trivy-report.json, trivy-image-report.json', allowEmptyArchive: true
            sh 'trivy clean --scan-cache'
            sh 'docker builder prune -f --filter "until=24h"'
        }    
    }
}
