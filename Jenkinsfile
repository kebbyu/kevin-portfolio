pipeline {
  agent any

  tools {nodejs 'kevin-portfolio'}
  stages {
    stage('Install') {
      steps {
        nodejs ('kevin-portfolio') {
          sh 'echo Installing dependencies...'
          sh 'sudo apt-get update && sudo apt-get install -y libatomic1'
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
  }
}