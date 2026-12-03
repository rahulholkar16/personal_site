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
    }
}