pipeline {
  agent any

  environment {
    VERCEL_HOOK_URL = credentials('vercel-hook')
  }

  tools {nodejs 'kevin-portfolio'}
  stages {
    stage('Checkout SCM') {
      steps {
        git url: "https://github.com/kebbyu/kevin-portfolio.git" , branch: "main"
      }
    }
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