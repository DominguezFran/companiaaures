document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MENÚ MÓVIL
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace (Móvil)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });

    // 2. INDICADOR DE SECCIÓN ACTIVA (SCROLL SPY MODERNIZADO)
    // Esto detecta qué sección se ve en pantalla y mueve la barra blanca
    
// 2. INDICADOR DE SECCIÓN ACTIVA (SCROLL SPY MEJORADO)
const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.3 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 1. Apagamos todos
                navLinks.forEach(link => link.classList.remove('active'));

                // 2. Obtenemos el ID de la sección visible
                const id = entry.target.getAttribute('id');
                
                // 3. Buscamos el link que tenga ese #id y lo encendemos
                // Al ser ahora un link normal (#trayectoria-home), esto funciona automático
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // 3. EFECTO HEADER TRANSPARENTE AL BAJAR
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(27, 27, 27, 0.98)'; // Más sólido al bajar
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
        } else {
            header.style.backgroundColor = 'rgba(27, 27, 27, 0.75)'; // Más transparente arriba
            header.style.boxShadow = 'none';
        }
    });
});

// =========================================
    // SISTEMA DE PESTAÑAS (TRAYECTORIA)
    // =========================================
    
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // 1. Quitar clase 'active' de todos los botones y contenidos
                tabButtons.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // 2. Agregar clase 'active' al botón clicado
                btn.classList.add('active');

                // 3. Mostrar el contenido correspondiente
                const tabId = btn.getAttribute('data-tab'); // 'obras' o 'cronologia'
                const contentToShow = document.getElementById(`tab-${tabId}`);
                
                if (contentToShow) {
                    contentToShow.classList.add('active');
                }
            });
        });
    }

    // =========================================
    // ACORDEÓN DE CRÉDITOS
    // =========================================
    
    const acc = document.getElementsByClassName("credits-toggle");

    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            // 1. Alternar clase 'active' para girar el icono
            this.classList.toggle("active");

            // 2. Controlar la altura del panel (Slide Down / Up)
            const panel = this.nextElementSibling;
            
            if (panel.style.maxHeight) {
                // Si está abierto, lo cerramos
                panel.style.maxHeight = null;
            } else {
                // Si está cerrado, lo abrimos a la altura exacta del contenido
                panel.style.maxHeight = panel.scrollHeight + "px";
            } 
        });
    }

    // =========================================
    // FORMULARIO DE CONTACTO (AJAX)
    // =========================================
    
    const contactForm = document.getElementById("contact-form");
    const successMessage = document.getElementById("success-message");
    const resetBtn = document.getElementById("reset-btn");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", async function(event) {
            event.preventDefault(); // 1. Evita que la página se recargue
            
            const data = new FormData(event.target);
            
            // 2. Envío asíncrono a Formspree
            fetch(event.target.action, {
                method: contactForm.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    // 3. SI FUE EXITOSO: Ocultar form, mostrar mensaje
                    contactForm.style.display = "none";
                    successMessage.style.display = "block";
                    contactForm.reset(); // Limpia los campos
                } else {
                    // Si hubo error en Formspree
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            formStatus.textContent = data["errors"].map(error => error["message"]).join(", ");
                        } else {
                            formStatus.textContent = "Hubo un error al enviar el formulario.";
                        }
                        formStatus.style.display = "block";
                    });
                }
            }).catch(error => {
                // Si hubo error de red
                formStatus.textContent = "Hubo un problema de conexión.";
                formStatus.style.display = "block";
            });
        });

        // 4. BOTÓN "ENVIAR NUEVO MENSAJE"
        resetBtn.addEventListener("click", () => {
            successMessage.style.display = "none";
            contactForm.style.display = "grid"; // O 'block'/'flex' según tu CSS original, 'grid' es lo que usas en .form-grid
            formStatus.style.display = "none";
        });
    }

    // =========================================
    // TRANSICIÓN SUAVE ENTRE PÁGINAS
    // =========================================

    const transitionEl = document.querySelector('.page-transition');
    const anchors = document.querySelectorAll('a');

    // 1. AL CARGAR LA PÁGINA: Quitar la cortina (Fade In)
    setTimeout(() => {
        if (transitionEl) {
            transitionEl.classList.add('reveal');
        }
    }, 100); // Pequeño retraso para asegurar que el navegador renderizó

    // 2. AL HACER CLIC EN ENLACES: Poner la cortina (Fade Out)
    anchors.forEach(anchor => {
        anchor.addEventListener('click', e => {
            const targetUrl = anchor.href;
            
            // Verificamos si es un enlace interno (misma web) y que no sea solo un ancla (#)
            // (Si es un ancla como #contacto, no queremos transición, solo scroll)
            const isInternal = targetUrl.includes(window.location.hostname) || targetUrl.startsWith('/');
            const isAnchor = targetUrl.includes('#') && targetUrl.split('#')[0] === window.location.href.split('#')[0];
            const isTargetBlank = anchor.target === '_blank';

            // Si es enlace a otra página interna y no abre pestaña nueva...
            if (isInternal && !isAnchor && !isTargetBlank) {
                e.preventDefault(); // 1. Frenamos el cambio de página brusco
                
                if (transitionEl) {
                    transitionEl.classList.remove('reveal'); // 2. Ponemos la cortina negra
                }

                // 3. Esperamos 500ms (lo que dura la animación CSS) y cambiamos
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 500);
            }
        });
    });