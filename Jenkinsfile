pipeline {
    agent any

    stages {
        stage('Getting latest Pulls') {
            steps {
                git 'https://github.com/mohammedtaher95/aim-playwright.git'
            }
        }

        stage('Setting up Environment') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'corepack enable'
                        sh 'yarn install'
                        sh 'yarn playwright install'
                        sh 'yarn playwright install-deps'
                    } else {
                        bat 'corepack enable'
                        bat 'yarn install'
                        bat 'yarn playwright install'
                    }
                }
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    def testCommand = 'yarn e2e' + env.JOB_BASE_NAME + ' --grep="@' + params.suite + '"'
                    if (isUnix()) {
                        sh testCommand
                    } else {
                        bat testCommand
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
            script {
                publishHTML(target: [
                    allowMissing: false,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: "Playwright Report",
                    reportTitles: params.suite + " Suite on " + env.JOB_BASE_NAME + " Environment"
                ])
            }
        }
    }
}
