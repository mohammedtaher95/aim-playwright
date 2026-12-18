pipeline {
   stages{
    stage('Getting latest Pulls') { // for display purposes
        // Get some code from a GitHub repository
        git 'https://github.com/mohammedtaher95/AIMTechAutomationPlayground'
        // Get the Maven tool.
        // ** NOTE: This 'M3' Maven tool must be configured
        // **       in the global configuration.
    }

    stage('Setting up Environment') { // for display purposes
       if (isUnix()) {
        sh 'corepack enable'
        sh 'yarn install'
        sh 'yarn playwright install'
        sh 'yarn plarywright install-deps'
            } else {
                bat('corepack enable')
                bat('yarn install')
                bat('yarn playwright install')
                bat('yarn plarywright install-deps')
            }
    }
   
    stage('Run Tests') {
        // Run the maven build
        if (isUnix()) {
                sh 'yarn e2e' + env.JOB_BASE_NAME + ' --grep="@' + params.suite + '"'
            } else {
                bat('yarn e2e' + env.JOB_BASE_NAME + ' --grep="@' + params.suite + '"')
            }
    }

    post {
        // If any of the above stages fail, the build will be marked as a failure
        always {
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
            script {
                // Archive the test results and send notifications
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
}
