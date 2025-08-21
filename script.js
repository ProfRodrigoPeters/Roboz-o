                    document.querySelector('.robot-body').style.backgroundColor = '#9ca3af';
                    document.querySelectorAll('.robot-eye').forEach(eye => eye.style.backgroundColor = '#ffffff');
                    document.querySelector('.robot-head').style.backgroundColor = '#d1d5db';
                    statusDisplay.textContent = isSpinning ? 'Estado: Girando' : 'Estado: Parado';
                }
            }
            // Animação de rotação
            function animate() {
                if (isSpinning) {
                    currentAngle += rotationSpeed;
                    if (currentAngle >= 360) currentAngle = 0;
                    
                    platform.style.transform = `translate(-50%, -50%) rotate(${currentAngle}deg)`;
                    
                    // Atualizar exibição do ângulo em radianos
                    const radians = (currentAngle * Math.PI / 180).toFixed(2);
                    angleDisplay.textContent = `Ângulo atual: ${radians} radianos`;
                    
                    // Movimento do robô (opcional)
                    const armMovement = Math.sin(currentAngle * Math.PI / 180) * 15;
                    document.querySelector('.robot-arm.left-arm').style.height = `${60 + armMovement}px`;
                    document.querySelector('.robot-arm.right-arm').style.height = `${60 - armMovement}px`;
                }
                
                requestAnimationFrame(animate);
            }
            // Interatividade com o robô
            robot.addEventListener('click', function() {
                alert('O robô foi ativado! Esta é uma demonstração de como ele poderia responder a interações.');
            });
            // Iniciar animação
            animate();
            updateRobotAppearance();
        });
    </script>
</body>
</html>
