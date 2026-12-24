# Jenkins CI Implementation

## 1. Project Overview

Jenkins is used in the Student Task Management System project to implement Continuous Integration (CI). It automates the process of checking out the source code from GitHub, validating the project files, and executing the pipeline whenever changes are pushed to the repository.

The integration of Jenkins with GitHub Webhooks enables automatic pipeline execution without manually triggering builds. Slack is also integrated to receive notifications about successful and failed builds.

## 2. Objectives

- Automate the Continuous Integration process.
- Integrate Jenkins with the GitHub repository.
- Automatically trigger builds whenever code changes are pushed.
- Validate the required HTML, CSS, and JavaScript project files.
- Send build status notifications through Slack.
- Improve the reliability and efficiency of the development workflow.

## 3. Tools and Technologies Used

- **Jenkins:** For Continuous Integration and pipeline automation.
- **Git and GitHub:** For source code management and version control.
- **GitHub Webhooks:** For automatically triggering Jenkins builds.
- **Slack:** For receiving build status notifications.
- **ngrok:** For exposing the locally running Jenkins server through a public HTTPS URL.
- **Groovy:** For writing the Jenkins pipeline script.

## 4. Jenkins Configuration

Jenkins was installed and configured on the local Windows system.

A Pipeline job named `Student-Task-Management-CI` was created.

The job was configured with the following details:

- **Repository URL:** https://github.com/Nireeksha-0611/Student-Task-Management-System
- **Source Code Management:** Git
- **Branch:** main
- **Pipeline Definition:** Pipeline script from SCM
- **Script Path:** jenkins/Jenkinsfile

The Jenkins job retrieves the project source code from the GitHub repository and executes the pipeline defined in the Jenkinsfile.

## 5. Jenkins Pipeline Implementation

A Jenkinsfile was created using Declarative Pipeline syntax.

The pipeline contains the following stages:

### Stage 1: Checkout

Retrieves the latest source code from the GitHub repository using the Git SCM configuration.

### Stage 2: Validate Project Files

Checks whether the essential project files and folders are available:

- index.html
- css/
- js/

If any required file or folder is missing, the pipeline fails. Otherwise, it confirms that all project files are present.

### Stage 3: Build Success

Displays a success message after the validation stage completes successfully.

## 6. GitHub Webhook Integration

GitHub Webhooks were configured to establish automatic communication between GitHub and Jenkins.

The Jenkins job was configured with the **GitHub hook trigger for GITScm polling** option.

ngrok was used to expose the local Jenkins server through a public HTTPS URL.

The webhook was configured in the GitHub repository with:

- Payload URL: Jenkins public URL followed by `/github-webhook/`
- Content Type: application/json
- Event: Just the push event
- Active: Enabled

Whenever code changes are pushed to GitHub, a webhook notification is sent to Jenkins, which automatically triggers the pipeline.

## 7. Slack Integration

Slack was integrated with Jenkins to receive notifications about pipeline execution.

The following configuration steps were performed:

1. Created a Slack workspace.
2. Created a channel named `jenkins-notifications`.
3. Created a Slack application named `Jenkins Notifications`.
4. Added the `chat:write` permission under Bot Token Scopes.
5. Installed the Slack application in the workspace.
6. Added the Slack bot to the notification channel.
7. Generated a Bot User OAuth Token.
8. Stored the token securely in Jenkins Credentials using the Secret Text option.
9. Configured Slack under Jenkins System settings.

The Jenkinsfile uses the `slackSend` step to send notifications after pipeline execution.

- Successful builds generate a success notification.
- Failed builds generate a failure notification.

## 8. Execution Procedure

1. Start the Jenkins server.
2. Start the ngrok tunnel to expose the local Jenkins server.
3. Make changes to the project source code.
4. Commit and push the changes to the GitHub repository.
5. GitHub sends a webhook notification to Jenkins.
6. Jenkins automatically starts the configured pipeline.
7. The pipeline checks out the source code and validates the required project files.
8. Jenkins sends the build status notification to the configured Slack channel.

## 9. Screenshots

The following screenshots provide evidence of the Jenkins implementation:

1. Jenkins Dashboard.
2. Student-Task-Management-CI Pipeline configuration.
3. Successful Jenkins pipeline execution.
4. Jenkins Console Output showing project file validation.
5. GitHub Webhook configuration.
6. GitHub Webhook successful delivery.
7. Automatic build execution after a GitHub push.
8. Slack channel showing successful build notification.

## 10. Outcome

The Jenkins Continuous Integration pipeline was successfully implemented and integrated with GitHub and Slack.

The system automatically triggers builds whenever changes are pushed to the GitHub repository. The pipeline validates the required project files and reports the execution status through Slack notifications.

This implementation demonstrates automated source code integration, build validation, webhook-based triggering, and build status monitoring.