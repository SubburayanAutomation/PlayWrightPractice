
pipeline {
    agent {
        label 'playwright-agent'
    }

    environment {
        CI = 'true'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out Playwright GitHub repository'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                echo 'Installing Chromium, Firefox and WebKit'
                bat 'npx playwright install chromium firefox webkit'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                echo 'Executing Playwright test cases'
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )

            publishHTML(target: [
                reportName: 'Playwright HTML Report',
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: false
            ])
        }

        success {
            echo 'Playwright execution completed successfully'
        }

        failure {
            echo 'Playwright execution failed. Check Console Output and HTML Report.'
        }
    }
}
