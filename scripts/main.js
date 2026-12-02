document.addEventListener('DOMContentLoaded', () => {
    const GITHUB_USER = 'xergio-rh';
    const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}`;
    const LINKEDIN_URL = 'https://www.linkedin.com/in/sergio-andres-rueda-hernandez-bb3161377/';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasMotionLibs = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

    if (hasMotionLibs) {
        gsap.registerPlugin(ScrollTrigger);
    }

    // =========================================================================
    // 1. TRANSLATIONS & CASE STUDIES
    // =========================================================================
    const translations = {
        es: {
            nav_home: 'Inicio',
            nav_about: 'Sobre mí',
            nav_projects: 'Proyectos',
            nav_contact: 'Contacto',
            nav_cmd: 'Comandos',
            nav_cmd_mobile: 'Abrir paleta de comandos (Ctrl+K)',

            hero_meta: 'Bucaramanga, Colombia (UTC-5) · Backend & Full-Stack',
            hero_desc: 'Desarrollador de software enfocado en construir aplicaciones web, APIs y automatizaciones con código claro, estructura modular y soluciones reales de punta a punta.',
            hero_cta_projects: 'Ver proyectos ↓',
            hero_cta_talk: 'Contacto',

            about_title: 'Sobre mí',
            about_p1: 'Formado con el rigor técnico de CampusLands y estudiante en las Unidades Tecnológicas de Santander (UTS). Me enfoco en resolver problemas complejos con código limpio, buena estructura de datos y atención al detalle.',
            about_p2: 'Trabajo cómodamente tanto en lógica de servidor y bases de datos como en interfaces web sin frameworks pesados, priorizando siempre que el software sea fácil de mantener y predecible.',
            about_video_btn: 'Ver presentación en video',

            stack_heading: 'Stack técnico',
            stack_backend: 'Backend',
            stack_frontend: 'Frontend',
            stack_db: 'Datos',
            stack_tools: 'Flujo',

            proj_title: 'Proyectos seleccionados',
            proj_hint: 'Haz clic en "Ver análisis" para revisar arquitectura y decisiones.',
            p_worldtv_tag: 'SITIO COMERCIAL EN PRODUCCIÓN',
            p_worldtv_desc: 'Tienda en línea y catálogo comercial para WorldTV Colombia orientada a productos de bienestar diario y cuidado personal, diseñada para navegación rápida y conversión clara.',
            p1_desc: 'Suite matemática interactiva para procesar matrices de dimensiones dinámicas, resolver sistemas de ecuaciones lineales y renderizar gráficas en tiempo real.',
            p2_desc: 'Plataforma web para explorar y reseñar cine y televisión. Implementa un sistema CRUD completo para perfiles de usuario y catálogos dinámicos.',
            p3_desc: 'Aplicación para administrar flujos de trabajo autónomos: proyectos, contratos, entregables y módulo financiero para ingresos, egresos y propuestas.',
            p4_desc: 'Simulador interactivo de Fórmula 1 con diseño propio. Consume datos mediante una API customizada y gestiona escuderías con operaciones CRUD.',
            view_case: 'Ver análisis →',

            contact_title: 'Contacto',
            contact_desc: 'Disponible para oportunidades de desarrollo backend o full-stack, proyectos freelance y colaboraciones técnicas.',
            contact_loc: 'Ubicación',
            contact_profile: 'Ver perfil ↗',

            form_name_label: 'Nombre',
            form_name_ph: 'Tu nombre',
            form_email_label: 'Correo',
            form_email_ph: 'tu@correo.com',
            form_msg_label: 'Mensaje',
            form_msg_ph: 'Cuéntame en qué puedo ayudarte...',
            form_submit: 'Enviar mensaje',
            form_sending: 'Enviando...',
            form_success: 'Mensaje enviado. Te responderé pronto.',
            form_error: 'No se pudo enviar el mensaje. Intenta de nuevo.',
            form_conn_error: 'Error de conexión al enviar el formulario.',
            footer_text: '© 2026 Sergio Rueda',

            modal_problem_label: '01 // El problema',
            modal_arch_label: '02 // Arquitectura',
            modal_challenge_label: '03 // Reto técnico',
            view_repo: 'Ver código ↗',
            live_demo: 'Abrir demo ↗',
            video_url: 'https://www.youtube.com/embed/FDe1DPdnQBo',
            cmd_placeholder: 'Buscar sección, proyecto o acción...'
        },
        en: {
            nav_home: 'Home',
            nav_about: 'About',
            nav_projects: 'Projects',
            nav_contact: 'Contact',
            nav_cmd: 'Commands',
            nav_cmd_mobile: 'Open command palette (Ctrl+K)',

            hero_meta: 'Bucaramanga, Colombia (UTC-5) · Backend & Full-Stack',
            hero_desc: 'Software developer focused on building web applications, APIs, and automations with clean code, modular structure, and end-to-end engineering.',
            hero_cta_projects: 'View projects ↓',
            hero_cta_talk: 'Contact',

            about_title: 'About me',
            about_p1: 'Trained with the technical rigor of CampusLands and studying at Unidades Tecnológicas de Santander (UTS). I focus on solving complex problems with clean code, solid data structures, and attention to detail.',
            about_p2: 'I work comfortably across server logic, databases, and lightweight web interfaces, prioritizing maintainable and predictable software.',
            about_video_btn: 'Watch video introduction',

            stack_heading: 'Tech stack',
            stack_backend: 'Backend',
            stack_frontend: 'Frontend',
            stack_db: 'Data',
            stack_tools: 'Workflow',

            proj_title: 'Selected projects',
            proj_hint: 'Click "Case study" to inspect architecture and decisions.',
            p_worldtv_tag: 'PRODUCTION COMMERCIAL SITE',
            p_worldtv_desc: 'Online store and commercial catalog for WorldTV Colombia focused on daily wellness and personal care products, built for fast browsing and clear conversion.',
            p1_desc: 'Interactive mathematical suite to process dynamic-dimension matrices, solve linear equation systems, and render real-time graphs.',
            p2_desc: 'Web platform to explore and review film and television. Implements full CRUD operations for user profiles and dynamic catalogs.',
            p3_desc: 'Application for managing freelance workflows: projects, contracts, deliverables, and a financial module for income, expenses, and proposals.',
            p4_desc: 'Interactive Formula 1 simulator with custom UI design. Consumes data from a custom API and manages teams with CRUD operations.',
            view_case: 'Case study →',

            contact_title: 'Contact',
            contact_desc: 'Open to backend or full-stack roles, freelance work, and technical collaborations.',
            contact_loc: 'Location',
            contact_profile: 'View profile ↗',

            form_name_label: 'Name',
            form_name_ph: 'Your name',
            form_email_label: 'Email',
            form_email_ph: 'you@company.com',
            form_msg_label: 'Message',
            form_msg_ph: 'Tell me how I can help...',
            form_submit: 'Send message',
            form_sending: 'Sending...',
            form_success: 'Message sent. I will reply soon.',
            form_error: 'Could not send message. Please try again.',
            form_conn_error: 'Connection error while sending the form.',
            footer_text: '© 2026 Sergio Rueda',

            modal_problem_label: '01 // The problem',
            modal_arch_label: '02 // Architecture',
            modal_challenge_label: '03 // Technical challenge',
            view_repo: 'View code ↗',
            live_demo: 'Open demo ↗',
            video_url: 'https://www.youtube.com/embed/JilkWYnRMqU',
            cmd_placeholder: 'Search section, project or action...'
        }
    };

    const caseStudies = {
        worldtv: {
            tag: '01 // PRODUCCIÓN · E-COMMERCE',
            title: 'WorldTV Colombia',
            img: 'assets/worldtv-bg.jpg',
            stack: 'HTML5 · CSS3 · JavaScript · Responsive Web',
            repo: 'https://github.com/xergio-rh/World-TV-Page',
            demo: 'https://www.worldtv.com.co/',
            es: {
                problem: 'WorldTV Colombia necesitaba una presencia web comercial clara y rápida para exhibir su catálogo de productos de bienestar y facilitar el contacto directo con clientes.',
                arch: 'Estructura web ligera y responsiva enfocada en carga rápida, jerarquía visual clara de productos y canales directos de atención.',
                challenge: 'Organizar el catálogo y la información comercial para que el usuario encuentre cada producto y su información de compra en pocos clics desde móvil o escritorio.'
            },
            en: {
                problem: 'WorldTV Colombia needed a clear, fast commercial web presence to showcase its wellness product catalog and streamline direct customer contact.',
                arch: 'Lightweight, responsive web structure focused on fast load times, clear product hierarchy, and direct customer support channels.',
                challenge: 'Structuring the catalog and commercial details so visitors can find products and purchasing info within a couple of clicks on mobile or desktop.'
            }
        },
        matrix: {
            tag: '02 // MATH ENGINE',
            title: 'Matrix & System Solver',
            img: 'assets/matrix-bg.JPG',
            stack: 'JavaScript (ES6+) · HTML5 · CSS3',
            repo: 'https://github.com/xergio-rh/Matrix-Calculator',
            demo: 'https://xergio-rh.github.io/Matrix-Calculator/',
            es: {
                problem: 'Resolver sistemas de ecuaciones lineales y operaciones matriciales de dimensiones variables manualmente es propenso a errores, y muchas calculadoras online no muestran el flujo lógico ni grafican en tiempo real.',
                arch: 'Separación entre el motor de cálculo algebraico (funciones puras para determinantes, inversas y eliminación Gauss-Jordan) y la capa de renderizado dinámico en el DOM.',
                challenge: 'Generar cuadrículas de entrada NxN dinámicas manteniendo el estado y recalculando resultados y gráficas instantáneamente en el navegador.'
            },
            en: {
                problem: 'Solving linear equation systems and variable-dimension matrix operations manually is error-prone, and most online tools lack clear logic or real-time graphing.',
                arch: 'Clean separation between the pure algebraic computation engine (determinants, inverses, Gauss-Jordan elimination) and the dynamic DOM rendering layer.',
                challenge: 'Generating dynamic NxN input grids while preserving state and keeping client-side recalculations and graph rendering instantaneous.'
            }
        },
        rinconada: {
            tag: '03 // CRUD PLATFORM',
            title: 'Rinconada',
            img: 'assets/rinconada-bg.JPG',
            stack: 'JavaScript (ES6+) · HTML5 · CSS3',
            repo: 'https://github.com/xergio-rh/Rinconada',
            demo: 'https://xergio-rh.github.io/Rinconada/',
            es: {
                problem: 'Los usuarios necesitan descubrir, filtrar y reseñar contenido de cine y series en una interfaz rápida y con gestión personalizada de perfiles.',
                arch: 'Arquitectura modular en Vanilla JS con flujo de datos estructurado para operaciones CRUD sobre perfiles, reseñas y catálogos.',
                challenge: 'Sincronizar múltiples vistas (catálogo, filtros, detalle y reseñas) manteniendo transiciones fluidas y consistencia visual.'
            },
            en: {
                problem: 'Users need a fast interface to discover, filter, and review movies and TV shows with personalized profile management.',
                arch: 'Modular Vanilla JS architecture with structured data flow supporting full CRUD operations across profiles, reviews, and catalogs.',
                challenge: 'Keeping multiple views (catalog, filters, detail view, and reviews) synchronized with consistent UI state.'
            }
        },
        freelancers: {
            tag: '04 // WORKFLOW & FINANCE',
            title: 'Gestor de Freelancers',
            img: 'assets/freelancers-bg.jpeg',
            stack: 'Node.js · JavaScript',
            repo: 'https://github.com/xergio-rh/Gestor_de_Freelancer',
            demo: '',
            es: {
                problem: 'Los desarrolladores independientes suelen dispersar contratos, entregables, propuestas y control financiero en hojas de cálculo inconexas.',
                arch: 'Aplicación en Node.js organizada por dominios: gestión de proyectos, seguimiento de entregables y módulo financiero centralizado.',
                challenge: 'Modelar relaciones claras entre contratos, hitos de entrega y movimientos de ingresos/egresos para mantener trazabilidad.'
            },
            en: {
                problem: 'Independent developers often scatter contracts, deliverables, proposals, and financial tracking across disconnected spreadsheets.',
                arch: 'Node.js application organized around domain modules: project management, deliverable tracking, and a centralized financial ledger.',
                challenge: 'Modeling clean relationships between contracts, delivery milestones, and income/expense entries to keep proposals traceable.'
            }
        },
        f1: {
            tag: '05 // CUSTOM API CLIENT',
            title: 'F1 Interactive Simulator',
            img: 'assets/f1-bg.jpg',
            stack: 'JavaScript · Custom API · HTML5 · CSS3',
            repo: GITHUB_PROFILE_URL,
            demo: '',
            es: {
                problem: 'Visualizar y gestionar información dinámica de escuderías y carreras requiere una interfaz reactiva conectada a datos estructurados.',
                arch: 'Cliente web con maquetación propia conectado a una API customizada, implementando operaciones CRUD para administrar escuderías.',
                challenge: 'Orquestar peticiones asíncronas contra la API customizada y reflejar los cambios en tiempo real dentro del simulador.'
            },
            en: {
                problem: 'Visualizing and managing dynamic team and race data requires a responsive interface backed by structured endpoints.',
                arch: 'Custom-designed web client integrated with a custom API, implementing CRUD operations to manage racing teams.',
                challenge: 'Orchestrating asynchronous requests against the custom API and updating simulation state in real time.'
            }
        }
    };

    // =========================================================================
    // 2. TEXT SCRAMBLE & KINETIC SPLIT HELPERS
    // =========================================================================
    const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

    function scrambleText(el, targetText, duration = 650) {
        if (!el || prefersReducedMotion) {
            if (el && targetText) el.textContent = targetText;
            return;
        }
        const finalStr = targetText || el.dataset.scrambleTarget || el.textContent;
        el.dataset.scrambleTarget = finalStr;

        if (el._scrambleRaf) cancelAnimationFrame(el._scrambleRaf);
        const start = performance.now();

        function frame(now) {
            const progress = Math.min((now - start) / duration, 1);
            const revealedCount = Math.floor(progress * finalStr.length);
            let output = '';

            for (let i = 0; i < finalStr.length; i++) {
                const ch = finalStr[i];
                if (ch === ' ' || ch === '\n') {
                    output += ch;
                } else if (i < revealedCount) {
                    output += ch;
                } else {
                    output += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
                }
            }

            el.textContent = output;
            if (progress < 1) {
                el._scrambleRaf = requestAnimationFrame(frame);
            } else {
                el.textContent = finalStr;
            }
        }

        el._scrambleRaf = requestAnimationFrame(frame);
    }

    function splitHeroChars() {
        const h1 = document.getElementById('hero-title');
        if (!h1 || h1.dataset.splitDone) return [];
        const text = h1.textContent.trim();
        h1.dataset.splitDone = 'true';
        h1.setAttribute('aria-label', text);
        h1.innerHTML = text.split('').map(ch => {
            if (ch === ' ') return '<span class="inline-block">&nbsp;</span>';
            return `<span class="char-mask"><span class="char-inner">${ch}</span></span>`;
        }).join('');
        return h1.querySelectorAll('.char-inner');
    }

    // =========================================================================
    // 3. LANGUAGE & TOAST
    // =========================================================================
    let currentLang = localStorage.getItem('preferred-language') || 'es';

    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        if (!toast || !toastMsg) return;
        toastMsg.textContent = message;
        toast.classList.remove('hidden');
        if (hasMotionLibs && !prefersReducedMotion) {
            gsap.fromTo(toast, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' });
        }
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.add('hidden'), 3200);
    }

    function setLanguage(lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        localStorage.setItem('preferred-language', lang);
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
        });

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
                el.dataset.scrambleTarget = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) el.setAttribute('placeholder', translations[lang][key]);
        });

        const cmdInput = document.getElementById('cmd-input');
        if (cmdInput) cmdInput.setAttribute('placeholder', translations[lang].cmd_placeholder);
    }

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn')));
    });

    // =========================================================================
    // 4. LENIS SMOOTH SCROLL + PROGRESS BAR + SCROLL SPY
    // =========================================================================
    let lenis = null;
    if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion) {
        lenis = new Lenis({
            duration: 1.15,
            easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
        });

        if (hasMotionLibs) {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add(time => {
                lenis.raf(time * 1000);
            });
            gsap.ticker.lagSmoothing(0);
        } else {
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    }

    // Smooth anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo(targetEl, { offset: -64 });
            } else {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Scroll Progress + Active Nav
    const progressEl = document.getElementById('scroll-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function updateScrollUI() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
        if (progressEl) {
            progressEl.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
        }

        let activeId = 'inicio';
        const scrollPos = window.scrollY + 180;
        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop) activeId = sec.id;
        });
        navLinks.forEach(link => {
            const isActive = link.getAttribute('data-section') === activeId;
            link.classList.toggle('active', isActive);
            link.classList.toggle('text-ink', isActive);
            link.classList.toggle('text-inkMuted', !isActive);
        });
    }

    if (lenis) {
        lenis.on('scroll', updateScrollUI);
    } else {
        window.addEventListener('scroll', updateScrollUI, { passive: true });
    }

    // =========================================================================
    // 5. PRELOADER & KINETIC HERO ENTRANCE
    // =========================================================================
    function initIntroAndMotion() {
        const preloader = document.getElementById('preloader');
        const countEl = document.getElementById('preloader-count');
        const barEl = document.getElementById('preloader-bar');
        const heroChars = splitHeroChars();

        if (!hasMotionLibs || prefersReducedMotion) {
            if (preloader) preloader.style.display = 'none';
            return;
        }

        gsap.set(heroChars, { yPercent: 115, rotate: 4 });
        gsap.set('.hero-stagger', { y: 24, opacity: 0 });

        const playHero = () => {
            const eyebrow = document.getElementById('hero-eyebrow');
            if (eyebrow) scrambleText(eyebrow, eyebrow.textContent, 750);

            gsap.timeline()
                .to(heroChars, {
                    yPercent: 0,
                    rotate: 0,
                    duration: 0.75,
                    stagger: 0.032,
                    ease: 'expo.out'
                })
                .to('.hero-stagger', {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.09,
                    ease: 'power3.out'
                }, '-=0.45');
        };

        if (preloader && countEl && barEl) {
            const counter = { val: 0 };
            gsap.timeline({
                onComplete: () => {
                    preloader.style.display = 'none';
                    playHero();
                }
            })
            .to(counter, {
                val: 100,
                duration: 0.85,
                ease: 'power2.inOut',
                onUpdate: () => {
                    const v = Math.round(counter.val);
                    countEl.textContent = `${String(v).padStart(2, '0')}%`;
                    barEl.style.width = `${v}%`;
                }
            })
            .to(preloader, {
                yPercent: -100,
                duration: 0.7,
                ease: 'power4.inOut'
            }, '+=0.08');
        } else {
            playHero();
        }

        // Scroll-triggered reveals
        gsap.utils.toArray('.reveal-block').forEach(block => {
            gsap.from(block, {
                y: 36,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: block,
                    start: 'top 86%',
                    once: true
                }
            });
        });

        // Stack rows stagger
        gsap.from('.stack-row', {
            x: -20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.stack-row',
                start: 'top 88%',
                once: true
            }
        });

        // Project cards stagger
        gsap.from('.project-anim', {
            y: 44,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#proyectos',
                start: 'top 80%',
                once: true
            }
        });

        // Scramble headings on scroll
        document.querySelectorAll('.scramble-scroll').forEach(heading => {
            ScrollTrigger.create({
                trigger: heading,
                start: 'top 88%',
                once: true,
                onEnter: () => scrambleText(heading, heading.textContent, 650)
            });
        });

        // Hover scramble on project titles & nav links
        document.querySelectorAll('.scramble-hover').forEach(el => {
            el.addEventListener('mouseenter', () => {
                scrambleText(el, el.dataset.scrambleTarget || el.textContent, 420);
            });
        });

        // Infinite Marquee reactive to scroll direction & velocity
        const marqueeTrack = document.getElementById('marquee-track');
        let marqueeTween = null;
        if (marqueeTrack) {
            marqueeTween = gsap.to(marqueeTrack, {
                xPercent: -50,
                repeat: -1,
                duration: 24,
                ease: 'none'
            });
        }

        // Scroll Velocity Skew + Marquee Speed/Direction Boost
        const skewSetters = gsap.utils.toArray('.skew-on-scroll').map(el =>
            gsap.quickTo(el, 'skewY', { duration: 0.35, ease: 'power3.out' })
        );

        ScrollTrigger.create({
            onUpdate: self => {
                const vel = self.getVelocity();
                const skew = gsap.utils.clamp(-3.2, 3.2, vel / -350);
                skewSetters.forEach(setSkew => setSkew(skew));

                if (marqueeTween) {
                    const dir = self.direction >= 0 ? 1 : -1;
                    const boost = Math.min(Math.abs(vel) / 450, 3.5);
                    gsap.to(marqueeTween, {
                        timeScale: dir * (1 + boost),
                        duration: 0.35,
                        overwrite: true,
                        onComplete: () => {
                            gsap.to(marqueeTween, { timeScale: dir, duration: 0.8 });
                        }
                    });
                }
            }
        });
    }

    // =========================================================================
    // 6. MAGNETIC ELEMENTS + 3D TILT CARDS + CUSTOM CURSOR
    // =========================================================================
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (isFinePointer && hasMotionLibs && !prefersReducedMotion) {
        // Magnetic Buttons & Texts
        document.querySelectorAll('.magnetic').forEach(el => {
            const strength = parseFloat(el.dataset.magneticStrength) || 0.32;
            const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
            const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

            el.addEventListener('mousemove', e => {
                const rect = el.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
                xTo(dx);
                yTo(dy);
            });

            el.addEventListener('mouseleave', () => {
                gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.35)' });
            });
        });

        // 3D Tilt + Inner Image Parallax
        document.querySelectorAll('.tilt-card').forEach(card => {
            const img = card.querySelector('.tilt-img');
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                gsap.to(card, {
                    rotationY: nx * 8,
                    rotationX: -ny * 8,
                    transformPerspective: 1000,
                    duration: 0.4,
                    ease: 'power2.out'
                });
                if (img) {
                    gsap.to(img, {
                        x: nx * -14,
                        y: ny * -14,
                        scale: 1.06,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.65,
                    ease: 'power3.out'
                });
                if (img) {
                    gsap.to(img, {
                        x: 0,
                        y: 0,
                        scale: 1,
                        duration: 0.65,
                        ease: 'power3.out'
                    });
                }
            });
        });

        // Custom Intelligent Cursor
        const dot = document.getElementById('cursor-dot');
        const ring = document.getElementById('cursor-ring');
        const label = document.getElementById('cursor-label');

        if (dot && ring && label) {
            document.body.classList.add('has-custom-cursor');
            dot.classList.remove('hidden');
            ring.classList.remove('hidden');

            const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
            const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
            const ringX = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' });
            const ringY = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' });

            window.addEventListener('mousemove', e => {
                dotX(e.clientX);
                dotY(e.clientY);
                ringX(e.clientX);
                ringY(e.clientY);
            });

            document.querySelectorAll('[data-cursor]').forEach(target => {
                target.addEventListener('mouseenter', e => {
                    e.stopPropagation();
                    const text = target.getAttribute('data-cursor');
                    if (text) {
                        label.textContent = text;
                        ring.classList.add('has-label');
                    }
                });
                target.addEventListener('mouseleave', () => {
                    label.textContent = '';
                    ring.classList.remove('has-label');
                });
            });
        }
    }

    // =========================================================================
    // 7. MOBILE MENU & GITHUB LIVE COUNT
    // =========================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });
    }

    async function loadGitHubCount() {
        try {
            const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`);
            if (!res.ok) return;
            const data = await res.json();
            if (typeof data.public_repos === 'number') {
                const ghEl = document.getElementById('gh-public-repos');
                const heroGh = document.getElementById('hero-gh-count');
                if (ghEl) ghEl.textContent = `${data.public_repos} repos`;
                if (heroGh) heroGh.textContent = `@${GITHUB_USER} · ${data.public_repos} repos`;
            }
        } catch {
            // Silent fallback
        }
    }

    // =========================================================================
    // 8. ANIMATED MODALS (CASE STUDY, VIDEO, COMMAND PALETTE)
    // =========================================================================
    function animateModalIn(backdrop, panel, staggerSelector = null) {
        backdrop.classList.remove('hidden');
        backdrop.classList.add('flex');
        document.body.style.overflow = 'hidden';
        if (lenis) lenis.stop();

        if (hasMotionLibs && !prefersReducedMotion) {
            gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });
            gsap.fromTo(panel,
                { scale: 0.93, y: 20, opacity: 0, filter: 'blur(6px)' },
                { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.4, ease: 'back.out(1.4)' }
            );
            if (staggerSelector) {
                gsap.fromTo(panel.querySelectorAll(staggerSelector),
                    { x: -16, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.35, stagger: 0.08, delay: 0.12, ease: 'power3.out' }
                );
            }
        }
    }

    function animateModalOut(backdrop, panel, onDone) {
        if (backdrop.classList.contains('hidden')) return;
        const finish = () => {
            backdrop.classList.add('hidden');
            backdrop.classList.remove('flex');
            document.body.style.overflow = '';
            if (lenis) lenis.start();
            if (onDone) onDone();
        };

        if (hasMotionLibs && !prefersReducedMotion) {
            gsap.to(panel, { scale: 0.95, y: 12, opacity: 0, duration: 0.2, ease: 'power2.in' });
            gsap.to(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: finish });
        } else {
            finish();
        }
    }

    // Case Study Modal
    const caseModal = document.getElementById('case-study-modal');
    const casePanel = document.getElementById('case-modal-panel');
    const closeCaseBtn = document.getElementById('close-modal-btn');

    function openCaseStudy(key) {
        const data = caseStudies[key];
        if (!data || !caseModal || !casePanel) return;
        const copy = data[currentLang] || data.es;

        document.getElementById('modal-tag').textContent = data.tag;
        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-stack').textContent = data.stack;

        const imgWrap = document.getElementById('modal-img-wrap');
        const img = document.getElementById('modal-img');
        if (imgWrap && img) {
            if (data.img) {
                img.src = data.img;
                img.alt = data.title;
                imgWrap.classList.remove('hidden');
            } else {
                img.src = '';
                imgWrap.classList.add('hidden');
            }
        }

        document.getElementById('modal-problem').textContent = copy.problem;
        document.getElementById('modal-arch').textContent = copy.arch;
        document.getElementById('modal-challenge').textContent = copy.challenge;

        document.getElementById('modal-repo-link').href = data.repo;
        const demoLink = document.getElementById('modal-demo-link');
        if (data.demo) {
            demoLink.href = data.demo;
            demoLink.classList.remove('hidden');
        } else {
            demoLink.classList.add('hidden');
        }

        animateModalIn(caseModal, casePanel, '.modal-stagger');
    }

    function closeCaseStudy() {
        if (caseModal && casePanel) animateModalOut(caseModal, casePanel);
    }

    document.querySelectorAll('.open-case-study').forEach(btn => {
        btn.addEventListener('click', () => openCaseStudy(btn.getAttribute('data-project')));
    });
    if (closeCaseBtn) closeCaseBtn.addEventListener('click', closeCaseStudy);
    if (caseModal) {
        caseModal.addEventListener('click', e => {
            if (e.target === caseModal) closeCaseStudy();
        });
    }

    // Video Modal
    const videoModal = document.getElementById('video-modal');
    const videoPanel = document.getElementById('video-modal-panel');
    const openVideoBtn = document.getElementById('open-video-btn');
    const closeVideoBtn = document.getElementById('close-video-btn');
    const aboutVideoIframe = document.getElementById('about-video');

    function openVideoModal() {
        if (!videoModal || !videoPanel || !aboutVideoIframe) return;
        aboutVideoIframe.src = translations[currentLang].video_url;
        animateModalIn(videoModal, videoPanel);
    }

    function closeVideoModal() {
        if (!videoModal || !videoPanel || !aboutVideoIframe) return;
        animateModalOut(videoModal, videoPanel, () => {
            aboutVideoIframe.src = '';
        });
    }

    if (openVideoBtn) openVideoBtn.addEventListener('click', openVideoModal);
    if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeVideoModal);
    if (videoModal) {
        videoModal.addEventListener('click', e => {
            if (e.target === videoModal) closeVideoModal();
        });
    }

    // Command Palette
    const cmdPalette = document.getElementById('cmd-palette');
    const cmdPanel = document.getElementById('cmd-panel');
    const cmdInput = document.getElementById('cmd-input');
    const cmdList = document.getElementById('cmd-list');
    let selectedCmdIndex = 0;

    function scrollToId(id) {
        const target = document.getElementById(id);
        if (!target) return;
        if (lenis) lenis.scrollTo(target, { offset: -64 });
        else target.scrollIntoView({ behavior: 'smooth' });
    }

    function getCommands() {
        const isEs = currentLang === 'es';
        return [
            { label: isEs ? 'Inicio' : 'Home', hint: '#inicio', action: () => scrollToId('inicio') },
            { label: isEs ? 'Sobre mí' : 'About me', hint: '#sobre-mi', action: () => scrollToId('sobre-mi') },
            { label: isEs ? 'Proyectos' : 'Projects', hint: '#proyectos', action: () => scrollToId('proyectos') },
            { label: isEs ? 'Contacto' : 'Contact', hint: '#contacto', action: () => scrollToId('contacto') },
            { label: 'WorldTV Colombia', hint: '01', action: () => openCaseStudy('worldtv') },
            { label: 'Matrix & System Solver', hint: '02', action: () => openCaseStudy('matrix') },
            { label: 'Rinconada', hint: '03', action: () => openCaseStudy('rinconada') },
            { label: 'Gestor de Freelancers', hint: '04', action: () => openCaseStudy('freelancers') },
            { label: 'F1 Interactive Simulator', hint: '05', action: () => openCaseStudy('f1') },
            { label: isEs ? 'Ver video de presentación' : 'Watch video intro', hint: 'YouTube', action: openVideoModal },
            { label: isEs ? 'Cambiar a English (EN)' : 'Switch to Español (ES)', hint: isEs ? 'EN' : 'ES', action: () => setLanguage(isEs ? 'en' : 'es') },
            { label: 'GitHub (@xergio-rh)', hint: '↗', action: () => window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer') },
            { label: 'LinkedIn', hint: '↗', action: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer') }
        ];
    }

    function renderCommands(filter = '') {
        if (!cmdList) return;
        const q = filter.trim().toLowerCase();
        const filtered = getCommands().filter(c =>
            c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
        );
        if (selectedCmdIndex >= filtered.length) selectedCmdIndex = 0;

        cmdList.innerHTML = filtered.map((cmd, idx) => `
            <button type="button" class="cmd-item w-full flex items-center justify-between px-3 py-2 rounded text-left text-sm text-inkMuted hover:bg-surfaceHover hover:text-ink transition-colors ${idx === selectedCmdIndex ? 'selected' : ''}">
                <span>${cmd.label}</span>
                <span class="font-mono text-[11px] text-inkDim">${cmd.hint}</span>
            </button>
        `).join('');

        cmdList.querySelectorAll('.cmd-item').forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                closeCmdPalette();
                filtered[idx].action();
            });
        });
    }

    function openCmdPalette() {
        if (!cmdPalette || !cmdPanel || !cmdInput) return;
        if (mobileMenu) mobileMenu.classList.add('hidden');
        selectedCmdIndex = 0;
        cmdInput.value = '';
        renderCommands();
        animateModalIn(cmdPalette, cmdPanel);
        setTimeout(() => cmdInput.focus(), 60);
    }

    function closeCmdPalette() {
        if (cmdPalette && cmdPanel) animateModalOut(cmdPalette, cmdPanel);
    }

    ['cmd-trigger-btn', 'mobile-cmd-btn', 'footer-cmd-btn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', openCmdPalette);
    });

    if (cmdPalette) {
        cmdPalette.addEventListener('click', e => {
            if (e.target === cmdPalette) closeCmdPalette();
        });
    }

    if (cmdInput) {
        cmdInput.addEventListener('input', () => {
            selectedCmdIndex = 0;
            renderCommands(cmdInput.value);
        });
        cmdInput.addEventListener('keydown', e => {
            const items = cmdList.querySelectorAll('.cmd-item');
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedCmdIndex = (selectedCmdIndex + 1) % Math.max(items.length, 1);
                renderCommands(cmdInput.value);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedCmdIndex = (selectedCmdIndex - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1);
                renderCommands(cmdInput.value);
            } else if (e.key === 'Enter' && items[selectedCmdIndex]) {
                e.preventDefault();
                items[selectedCmdIndex].click();
            }
        });
    }

    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdPalette && cmdPalette.classList.contains('hidden')) openCmdPalette();
            else closeCmdPalette();
        } else if (e.key === 'Escape') {
            closeCmdPalette();
            closeCaseStudy();
            closeVideoModal();
        }
    });

    // =========================================================================
    // 9. WEB3FORMS CONTACT FORM
    // =========================================================================
    const contactForm = document.getElementById('contact-form');
    const btnSubmit = document.getElementById('btn-submit');

    if (contactForm && btnSubmit) {
        contactForm.addEventListener('submit', async e => {
            e.preventDefault();
            const originalText = btnSubmit.textContent;
            btnSubmit.disabled = true;
            btnSubmit.textContent = translations[currentLang].form_sending;

            try {
                const payload = Object.fromEntries(new FormData(contactForm));
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (res.status === 200) {
                    showToast(translations[currentLang].form_success);
                    contactForm.reset();
                } else {
                    showToast(translations[currentLang].form_error);
                }
            } catch {
                showToast(translations[currentLang].form_conn_error);
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.textContent = originalText;
            }
        });
    }

    // Initialize
    setLanguage(currentLang);
    updateScrollUI();
    loadGitHubCount();
    initIntroAndMotion();
});
