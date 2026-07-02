pipeline {
  agent any

  tools {nodejs 'kevin-portfolio'}
  stages {
    stage('Install') {
      steps {
        nodejs ('kevin-portfolio') {
          sh 'echo Installing dependencies...'
          sh 'npm install'
        }
      }
    }
    stage('Build') {
      steps {
        nodejs ('kevin-portfolio') {
          sh 'echo Building...'
          sh 'npm run build'
        }
      }
    }
    stage('Deploy') {
      steps {
        sh 'curl -X POST $VERCEL_HOOK_URL'
      }
    }
  }
}