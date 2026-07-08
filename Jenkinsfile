pipeline {
  agent any

  tools {nodejs 'kevin-portfolio'}
  stages {
    stage('Checkout') {
      steps {
        checkout scm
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

    stage('Build Container Image') {
      steps {
        nodejs ('kevin-portfolio') {
          sh 'echo Packaging image...'
          sh 'docker build -t kevin-portfolio'
        }
      }
    }
  }
}