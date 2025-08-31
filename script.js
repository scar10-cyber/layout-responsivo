// Funcionalidade do carrinho
        document.addEventListener('DOMContentLoaded', function() {
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            const cartCount = document.querySelector('.cart-count');
            let count = 0;
            
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    count++;
                    cartCount.textContent = count;
                    
                    // Animação de feedback
                    button.textContent = 'Adicionado!';
                    button.style.backgroundColor = '#2ecc71';
                    
                    setTimeout(() => {
                        button.textContent = 'Adicionar ao Carrinho';
                        button.style.backgroundColor = '#3498db';
                    }, 1500);
                });
            });
        });