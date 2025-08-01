pipeline {
    agent any

    environment {
        BRANCH = "${env.BRANCH_NAME}"
        IMAGE = "ts4udocker/techserve4u"
        VERSION = "${env.BUILD_NUMBER}"
    }
    stages {
        stage('Build image') {
            steps{
                script{
                     if(BRANCH == 'production'){
                        //dockerImage = docker.build("${IMAGE}","f Dockerfile.staging .")
                     }else if(BRANCH == 'main'){
                         dockerImage = docker.build("${IMAGE}","-f Dockerfile .")
                     }
                }

            }
        }
        stage('Push image') {
            steps{
                script{
                     if(BRANCH == 'main'){
                            docker.withRegistry('', 'ts4udocker') {
                            dockerImage.push("${BRANCH}-${VERSION}")
                            dockerImage.push("${BRANCH}-latest")
                        }
                     }
                    
                }

            }
        }


        stage('Deploy image') {

            
            steps{
                script{
                    
                     if(BRANCH == 'main'){

                         withCredentials([string(credentialsId: 'doctl_token', variable: 'DO_API_KEY')]) {
                           
                                sh '''
                                doctl auth init --access-token $DO_API_KEY && \
                                doctl kubernetes cluster kubeconfig save ts4u-k8s --set-current-context && \
                                helm upgrade --install techserve4u ./helm/techserve4u --set image.tag=${BRANCH}-${VERSION}
                                '''
                            }

                        }
                     }
                    
                }

            }
        


        stage('Clean image') {
            steps{
                script{
                    sh "docker rmi ${IMAGE}"
                    sh "docker rmi ${IMAGE}:${BRANCH}-${VERSION}"
                    sh "docker rmi ${IMAGE}:${BRANCH}-latest"
                }

            }
        }
        
        
        
    }
}