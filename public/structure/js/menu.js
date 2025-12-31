  document.addEventListener('DOMContentLoaded', function() {
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileNav = document.getElementById('mobileNav');
            const mobileOverlay = document.getElementById('mobileOverlay');
            const body = document.body;
            
            // Función para abrir/cerrar el menú móvil
            function toggleMobileMenu() {
                mobileMenuBtn.classList.toggle('active');
                mobileNav.classList.toggle('active');
                mobileOverlay.classList.toggle('active');
                body.classList.toggle('menu-open');
            }
            
            // Evento para el botón del menú móvil
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
            
            // Evento para cerrar el menú al hacer clic en el overlay
            mobileOverlay.addEventListener('click', toggleMobileMenu);
            
            // Evento para cerrar el menú al hacer clic en un enlace (en móvil)
            const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (window.innerWidth <= 768) {
                        toggleMobileMenu();
                    }
                });
            });
            
            // Cerrar menú al redimensionar la ventana si se vuelve a desktop
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768) {
                    mobileMenuBtn.classList.remove('active');
                    mobileNav.classList.remove('active');
                    mobileOverlay.classList.remove('active');
                    body.classList.remove('menu-open');
                }
            });
        });