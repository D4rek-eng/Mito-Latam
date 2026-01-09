document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.floating-navbar');
    const body = document.body;

    const setScrollVar = () => body.style.setProperty('--scrollTop', `${window.scrollY}px`);
    window.addEventListener('scroll', setScrollVar);
    setScrollVar();

    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    ScrollSmoother.create({
        wrapper: '.wrapper',
        content: '.content',
        smooth: 1.2,
        effects: true
    });

    gsap.utils.toArray('.parallax-section').forEach((section) => {
        gsap.to(section, {
            backgroundPositionY: '40%',
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        const children = section.querySelectorAll('.section__label, h2, p, .legend-card, .region-card');
        gsap.from(children, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.12,
            scrollTrigger: {
                trigger: section,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Efecto etéreo de espectros en las tarjetas de leyendas
    const legendCards = document.querySelectorAll('.legend-card');
    
    legendCards.forEach((card) => {
        const specter = card.querySelector('.legend-card__specter');
        
        if (!specter) return;
        
        // Calcular el tamaño máximo del círculo (diagonal de la tarjeta + margen)
        const getMaxRadius = () => {
            const rect = card.getBoundingClientRect();
            const diagonal = Math.sqrt(rect.width * rect.width + rect.height * rect.height);
            // Agregar un 20% extra para asegurar que cubra toda la tarjeta
            return (diagonal / 2) * 1.2;
        };
        
        let hoverAnimation = null;
        let timeline = null;
        
        // Animación de entrada (hover) - efecto de humo etéreo
        card.addEventListener('mouseenter', () => {
            if (hoverAnimation) hoverAnimation.kill();
            if (timeline) timeline.kill();
            
            const maxRadius = getMaxRadius();
            
            // Crear timeline para animaciones simultáneas
            timeline = gsap.timeline();
            
            timeline.to(specter, {
                clipPath: `circle(${maxRadius}px at 50% 50%)`,
                duration: 1.4,
                ease: 'power1.out'
            }, 0);
            
            timeline.to(specter, {
                opacity: 0.85,
                duration: 1.2,
                ease: 'sine.out'
            }, 0);
            
            // Efecto sutil de escala para el "humo"
            timeline.fromTo(specter, 
                { scale: 0.95 },
                { 
                    scale: 1,
                    duration: 1.4,
                    ease: 'power1.out'
                }, 0
            );
        });
        
        // Animación de salida (mouseleave) - se disipa como humo
        card.addEventListener('mouseleave', () => {
            if (hoverAnimation) hoverAnimation.kill();
            if (timeline) timeline.kill();
            
            timeline = gsap.timeline();
            
            timeline.to(specter, {
                clipPath: 'circle(0% at 50% 50%)',
                duration: 0.8,
                ease: 'power2.in'
            }, 0);
            
            timeline.to(specter, {
                opacity: 0,
                duration: 0.6,
                ease: 'power2.in'
            }, 0);
            
            timeline.to(specter, {
                scale: 0.95,
                duration: 0.8,
                ease: 'power2.in'
            }, 0);
        });
    });

    // Horizontal Scroll Gallery con Pin y cambio de color
    const gallery = document.querySelector('.gallery');
    const galleryTrack = document.querySelector('.gallery-track');
    const galleryCards = document.querySelectorAll('.gallery-card');

    if (gallery && galleryTrack && galleryCards.length > 0) {
        // Esperar a que las tarjetas se rendericen para calcular dimensiones
        const calculateScroll = () => {
            const cardWidth = galleryCards[0].offsetWidth;
            const gap = 32; // 2rem en px
            const padding = window.innerWidth <= 640 ? 24 : 32; // padding lateral
            const totalWidth = (cardWidth + gap) * galleryCards.length - gap + (padding * 2);
            const viewportWidth = window.innerWidth;
            const scrollDistance = totalWidth - viewportWidth;

            // Establecer el ancho del track
            gsap.set(galleryTrack, { width: totalWidth });

            // Limpiar ScrollTrigger anterior si existe
            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.vars && trigger.vars.trigger === gallery) {
                    trigger.kill();
                }
            });

            // Crear el ScrollTrigger con pin
            gsap.to(galleryTrack, {
                x: -scrollDistance,
                ease: 'none',
                scrollTrigger: {
                    trigger: gallery,
                    start: 'top top',
                    end: () => `+=${scrollDistance + viewportWidth}`,
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        // Calcular qué tarjeta está más centrada en el viewport
                        const progress = self.progress;
                        const cardIndex = Math.min(
                            Math.round(progress * (galleryCards.length - 1)),
                            galleryCards.length - 1
                        );
                        const activeCard = galleryCards[cardIndex];
                        
                        // Remover clase active de todas las tarjetas
                        galleryCards.forEach(card => card.classList.remove('active'));
                        
                        // Agregar clase active a la tarjeta actual
                        if (activeCard) {
                            activeCard.classList.add('active');
                            
                            // Cambiar el color de fondo según el tema de la tarjeta activa
                            const theme = activeCard.getAttribute('data-theme');
                            gallery.setAttribute('data-active-theme', theme || '');
                        }
                    }
                }
            });
        };

        // Calcular inicialmente
        calculateScroll();

        // Recalcular en resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(calculateScroll, 250);
        });
    }

    // Menú hamburguesa con animación GSAP (solo en móvil)
    const menuToggle = document.querySelector('.navbar-toggle');
    const navMenu = document.querySelector('.navbar-links');
    
    // Función para verificar si estamos en modo móvil
    const isMobile = () => window.innerWidth <= 900;
    
    if (menuToggle && navMenu) {
        let isOpen = false;
        let menuItemsTimeline = null;
        
        // Solo inicializar animaciones si estamos en móvil
        const initMobileMenu = () => {
            if (isMobile()) {
                const menuItems = navMenu.querySelectorAll('.navbar-link');
                
                // Limpiar timeline anterior si existe
                if (menuItemsTimeline) {
                    menuItemsTimeline.kill();
                }
                
                // Establecer estado inicial del menú (oculto)
                gsap.set(navMenu, {
                    opacity: 0,
                    visibility: 'hidden',
                    y: -30,
                    scale: 0.95
                });
                
                // Establecer estado inicial de los items del menú
                gsap.set(menuItems, {
                    y: 30,
                    opacity: 0,
                    scale: 0.9
                });
                
                menuItemsTimeline = gsap.timeline({ paused: true });
                
                menuItemsTimeline
                    .to(navMenu, {
                        opacity: 1,
                        visibility: 'visible',
                        y: 0,
                        scale: 1,
                        duration: 0.4,
                        ease: 'power2.out'
                    })
                    .to(menuItems, {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.5,
                        stagger: 0.08,
                        ease: 'back.out(1.2)'
                    }, 0.15);
            } else {
                // En desktop, asegurar que el menú esté visible
                gsap.set(navMenu, {
                    opacity: 1,
                    visibility: 'visible',
                    y: 0,
                    scale: 1,
                    clearProps: 'all'
                });
                gsap.set(navMenu.querySelectorAll('.navbar-link'), {
                    clearProps: 'all'
                });
                navMenu.classList.remove('is-open');
                isOpen = false;
            }
        };
        
        // Inicializar según el tamaño de pantalla
        initMobileMenu();
        
        // Re-inicializar al cambiar el tamaño de ventana
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (!isMobile() && isOpen) {
                    // Si cambiamos a desktop y el menú está abierto, cerrarlo
                    isOpen = false;
                    menuToggle.classList.remove('is-active');
                    if (menuItemsTimeline) {
                        menuItemsTimeline.reverse();
                    }
                    navMenu.classList.remove('is-open');
                    document.body.style.overflow = '';
                }
                initMobileMenu();
            }, 250);
        });
        
        menuToggle.addEventListener('click', () => {
            if (!isMobile()) return;
            
            isOpen = !isOpen;
            
            if (isOpen) {
                menuToggle.classList.add('is-active');
                if (menuItemsTimeline) {
                    menuItemsTimeline.play();
                }
                navMenu.classList.add('is-open');
                document.body.style.overflow = 'hidden';
            } else {
                menuToggle.classList.remove('is-active');
                if (menuItemsTimeline) {
                    menuItemsTimeline.reverse();
                }
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            }
        });
        
        // Cerrar menú al hacer clic en un enlace (solo en móvil)
        const menuItems = navMenu.querySelectorAll('.navbar-link');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                if (isOpen && isMobile()) {
                    isOpen = false;
                    menuToggle.classList.remove('is-active');
                    if (menuItemsTimeline) {
                        menuItemsTimeline.reverse();
                    }
                    navMenu.classList.remove('is-open');
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Cerrar menú al hacer clic fuera (solo en móvil)
        document.addEventListener('click', (e) => {
            if (isOpen && isMobile() && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                isOpen = false;
                menuToggle.classList.remove('is-active');
                if (menuItemsTimeline) {
                    menuItemsTimeline.reverse();
                }
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            }
        });
    }

    // Cambio de fondo en sección de regiones
    const regionSection = document.querySelector('.parallax-section.alt');
    const regionCards = document.querySelectorAll('.region-card');
    
    if (regionSection && regionCards.length > 0) {
        regionCards.forEach(card => {
            const region = card.getAttribute('data-region');
            
            card.addEventListener('mouseenter', () => {
                if (region) {
                    gsap.to(regionSection, {
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power2.out',
                        onStart: () => {
                            regionSection.setAttribute('data-region-theme', region);
                        }
                    });
                }
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(regionSection, {
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    onComplete: () => {
                        regionSection.removeAttribute('data-region-theme');
                    }
                });
            });
        });
    }

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        if (current > lastScroll + 10 && current > 120) {
            nav?.classList.add('is-hidden');
        } else {
            nav?.classList.remove('is-hidden');
        }
        lastScroll = current;
    });
});