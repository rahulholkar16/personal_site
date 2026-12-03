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

        // stage ('AWS Configure') {
        //     steps {
        //         withCredentials([[$class: 'AmazonWebServicesCredentialsBinding', credentialsId: 'aws-credentials']]) {
        //             sh 'aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID'
        //             sh 'aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY'
        //             sh 'aws configure set default.region ap-south-1'
        //         }
        //     }
        // }

        // stage ('Terraform Init') {
        //     steps {
        //         sh 'terraform init'
        //     }
        // }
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