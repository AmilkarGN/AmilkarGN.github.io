const TRANSLATIONS = {
    es: {
        pageTitle: 'Amilkar Guarachi | Ingeniería en Sistemas & Software',
        'nav.home': 'Inicio',
        'nav.skills': 'Stack',
        'nav.experience': 'Experiencia',
        'nav.projects': 'Proyectos',
        'nav.community': 'Comunidad',
        'nav.contact': 'Contacto',
        'hero.status': 'DISPONIBLE PARA PROYECTOS & COLABORACIÓN',
        'hero.greeting': 'Hola, soy',
        'hero.desc': 'Estudiante de 8.º semestre de Ingeniería en Sistemas (UNIFRANZ) con experiencia práctica en análisis, desarrollo y mejora de sistemas de información sobre código abierto, aplicaciones web full-stack, bases de datos PostgreSQL y soporte tecnológico.',
        'hero.ctaProjects': 'Explorar proyectos',
        'hero.m1Num': '8.º Sem.',
        'hero.metric1': 'Ingeniería en Sistemas',
        'hero.metric2': 'Experiencia institucional',
        'hero.metric3': '2do lugar Hack/Robótica',
        'skills.kicker': '01 // CAPACIDADES',
        'skills.title': 'Stack Tecnológico',
        'skills.g1': 'Desarrollo Web, Móvil & Portales',
        'skills.g2': 'Bases de Datos & Metodología',
        'skills.g3': 'QA, Soporte TI & Redes',
        'skills.g4': 'Visión Artificial, IA & Hardware',
        'skills.docs': 'Documentación Técnica',
        'skills.net': 'Redes & Soporte TI',
        'exp.kicker': '02 // TRAYECTORIA',
        'exp.title': 'Experiencia',
        'exp.current': 'En curso · 2026',
        'exp.ciesRole': 'Pasante de Sistemas',
        'exp.ciesOrg': 'CIES Salud Sexual y Reproductiva (ONG) · La Paz',
        'exp.ciesDesc': 'Análisis, mejora y documentación sistematizada de sistemas de información institucionales bajo principios de confidencialidad, atención al cliente interno y trabajo colaborativo:',
        'exp.ciesB1': 'Mejora de Sistemas de Información: actualización, optimización y documentación técnica de los sistemas de programación de quirófanos, pases de guardia, cotizador y expedientes clínicos utilizando Python (Django REST Framework y Flask), Angular, JavaScript/AJAX y PostgreSQL.',
        'exp.ciesB2': 'Portal Intranet (Salud Mental): desarrollo de componentes web en SharePoint Framework (SPFx), React y TypeScript con integración a Microsoft Teams para reserva de atención en línea.',
        'exp.ciesB3': 'Agente Conversacional para Pacientes: implementación de un asistente automatizado en CIES orientado a mejorar la atención e información al usuario.',
        'exp.ciesB4': 'Sistema de Notificaciones para Tickets (Telegram): desarrollo en Python, Flask y Telegram Bot API para agilizar la gestión y respuesta en tiempo real de incidencias internas.',
        'exp.ciesB5': 'Soporte en TI, Redes y Asistencia Remota: atención directa al cliente interno y equipos a distancia mediante AnyDesk, configuración de redes, diagnóstico de conectividad y mantenimiento de equipos resguardando la discreción y confidencialidad institucional.',
        'exp.badgeIT': 'Soporte TI & Redes',
        'projects.kicker': '03 // TRABAJO SELECCIONADO',
        'projects.title': 'Proyectos Destacados',
        'filter.all': 'Todos',
        'filter.ia': 'IA & Visión',
        'filter.web': 'Web Full-Stack',
        'filter.qa': 'QA & Automatización',
        'filter.hardware': 'Móvil & Hardware',
        'p1.cat': 'IA & Visión',
        'p1.title': 'Detección de Fatiga',
        'p1.desc': 'Sistema de visión artificial capaz de capturar y analizar puntos faciales en tiempo real para detectar signos de fatiga en conductores, mejorando la seguridad en entornos críticos mediante MediaPipe.',
        'p2.cat': 'IA & QA',
        'p2.title': 'Agente Autónomo de Pruebas QA con IA',
        'p2.desc': 'Plataforma web que utiliza un agente de IA con Groq para diseñar casos de prueba funcionales, ejecutarlos automáticamente en navegador real con Playwright capturando evidencias y generar reportes en Word.',
        'p3.cat': 'IA & Bienestar',
        'p3.title': 'Laiso · Detección de Burnout',
        'p3.desc': 'Asistente inteligente y sistema integral para monitorear señales de burnout en internos de medicina, combinando frontend en Vue, backend en Laravel y un microservicio RAG con FastAPI y Gemini. Proyecto presentado en entrevista y blog oficial de UNIFRANZ.',
        'p4.cat': 'Web Full-Stack',
        'p4.title': 'Logística de Transporte',
        'p4.desc': 'Plataforma integral para gestión de envíos, rutas, vehículos, conductores y monitoreo en mapa vivo. Diseñada con arquitectura modular y autenticación segura mediante JSON Web Tokens (JWT).',
        'p5.cat': 'IA & Móvil',
        'p5.title': 'Detección YOLO Nativa en Móvil',
        'p5.desc': 'Aplicación móvil nativa para inferencia en tiempo real directamente en el dispositivo mediante modelos YOLO exportados a TensorFlow Lite (.tflite), evaluada en emociones faciales y clasificación visual.',
        'p6.cat': 'Robótica & Hardware',
        'p6.title': 'Autitos Chocones',
        'p6.desc': 'Proyecto de robótica y electrónica centrado en el diseño y ensamblaje de hardware, combinando microcontroladores y sensores. Galardonado con el 2do lugar en una competencia de robótica local.',
        'p6.sensors': 'Sensores',
        'p6.award': '2do Lugar',
        'btn.frontend': 'Código (Frontend)',
        'btn.demo': 'Demo en vivo',
        'btn.code': 'Ver Código',
        'btn.article': 'Artículo',
        'btn.competitionArticle': 'Ver Artículo',
        'btn.roboticsArticle': 'Robótica',
        'status.privateBackend': 'Backend privado',
        'community.kicker': '04 // IMPACTO & RECONOCIMIENTOS',
        'community.title': 'Comunidad y Logros',
        'community.gdg': 'Miembro activo y colaborador en la comunidad de GDG La Paz, participando en eventos y desarrollo tecnológico.',
        'community.hackathon': 'Ganador del 2do lugar en la Hackathon organizada por la UNIFRANZ, demostrando habilidades en resolución de problemas bajo presión.',
        'community.badge': '2do Lugar · Hackathon',
        'community.pressTitle': 'Entrevistas & Prensa',
        'community.pressDesc': 'Entrevista en UNIFRANZ y TikTok sobre el proyecto Laiso (burnout), además del artículo sobre la competencia local de robótica.',
        'contact.kicker': '05 // CONECTEMOS',
        'contact.title': 'Contáctame',
        'contact.email': 'Correo',
        'contact.phone': 'WhatsApp / Celular',
        'footer.rights': 'Todos los derechos reservados.',
        roles: [
            'Ingeniería en Sistemas · 8.º Semestre',
            'Análisis y Desarrollo de Sistemas de Información',
            'Python, Django REST, Angular & PostgreSQL',
            'Automatización QA & Soporte TI'
        ]
    },
    en: {
        pageTitle: 'Amilkar Guarachi | Systems Engineering & Software',
        'nav.home': 'Home',
        'nav.skills': 'Stack',
        'nav.experience': 'Experience',
        'nav.projects': 'Projects',
        'nav.community': 'Community',
        'nav.contact': 'Contact',
        'hero.status': 'AVAILABLE FOR PROJECTS & COLLABORATION',
        'hero.greeting': "Hi, I'm",
        'hero.desc': '8th-semester Systems Engineering student (UNIFRANZ) experienced in analyzing, building, and improving open-source information systems, full-stack web apps, PostgreSQL databases, and IT support.',
        'hero.ctaProjects': 'Explore projects',
        'hero.m1Num': '8th Sem.',
        'hero.metric1': 'Systems Engineering',
        'hero.metric2': 'NGO / IT Experience',
        'hero.metric3': '2nd place Hack/Robotics',
        'skills.kicker': '01 // CAPABILITIES',
        'skills.title': 'Tech Stack',
        'skills.g1': 'Web, Mobile & Portal Dev',
        'skills.g2': 'Databases & Methodology',
        'skills.g3': 'QA, IT Support & Networks',
        'skills.g4': 'Computer Vision, AI & Hardware',
        'skills.docs': 'Technical Documentation',
        'skills.net': 'Networking & IT Support',
        'exp.kicker': '02 // EXPERIENCE',
        'exp.title': 'Experience',
        'exp.current': 'Present · 2026',
        'exp.ciesRole': 'Systems Engineering Intern',
        'exp.ciesOrg': 'CIES Sexual & Reproductive Health (NGO) · La Paz',
        'exp.ciesDesc': 'Analysis, enhancement, and structured documentation of institutional information systems focused on confidentiality, internal client support, and teamwork:',
        'exp.ciesB1': 'Information Systems Enhancement: updated, optimized, and documented operating room scheduling, shift handoff, price quoter, and clinic records systems using Python (Django REST Framework & Flask), Angular, JavaScript/AJAX, and PostgreSQL.',
        'exp.ciesB2': 'Intranet Portal (Mental Health): built webparts in SharePoint Framework (SPFx), React, and TypeScript integrated with Microsoft Teams for online appointment booking.',
        'exp.ciesB3': 'Patient Conversational Agent: implemented an automated assistant at CIES to improve user orientation and information delivery.',
        'exp.ciesB4': 'Telegram Ticket Notification System: built a Python, Flask, and Telegram Bot API tool to streamline real-time IT support ticket management.',
        'exp.ciesB5': 'IT Support, Networking & Remote Assistance: direct internal user support and remote assistance via AnyDesk, network configuration, connectivity diagnostics, and hardware maintenance upholding institutional confidentiality.',
        'exp.badgeIT': 'IT Support & Networking',
        'projects.kicker': '03 // SELECTED WORK',
        'projects.title': 'Featured Projects',
        'filter.all': 'All',
        'filter.ia': 'AI & Vision',
        'filter.web': 'Full-Stack Web',
        'filter.qa': 'QA & Automation',
        'filter.hardware': 'Mobile & Hardware',
        'p1.cat': 'AI & Vision',
        'p1.title': 'Driver Fatigue Detection',
        'p1.desc': 'Computer vision system capturing and analyzing facial landmarks in real time to detect driver fatigue signs, improving safety in critical environments with MediaPipe.',
        'p2.cat': 'AI & QA',
        'p2.title': 'Autonomous AI QA Testing Agent',
        'p2.desc': 'Web platform using a Groq-powered AI agent to design functional test cases, execute them automatically in a real browser with Playwright capturing screenshots, and export Word reports.',
        'p3.cat': 'AI & Wellness',
        'p3.title': 'Laiso · Burnout Detection',
        'p3.desc': 'Intelligent assistant and full-stack platform to monitor burnout signs in medical interns, combining a Vue frontend, Laravel backend, and a FastAPI + Gemini RAG microservice. Featured in an interview on the official UNIFRANZ blog.',
        'p4.cat': 'Full-Stack Web',
        'p4.title': 'Transport Logistics Platform',
        'p4.desc': 'End-to-end platform for managing shipments, routes, vehicles, drivers, and live map tracking. Built with modular architecture and JSON Web Token (JWT) authentication.',
        'p5.cat': 'AI & Mobile',
        'p5.title': 'Native Mobile YOLO Inference',
        'p5.desc': 'Native mobile application running real-time on-device inference using YOLO models exported to TensorFlow Lite (.tflite), evaluated on facial emotions and visual classification.',
        'p6.cat': 'Robotics & Hardware',
        'p6.title': 'Bumper Bots (Robotics)',
        'p6.desc': 'Robotics and electronics project focused on hardware design and assembly using microcontrollers and sensors. Awarded 2nd place in a local robotics competition.',
        'p6.sensors': 'Sensors',
        'p6.award': '2nd Place',
        'btn.frontend': 'Code (Frontend)',
        'btn.demo': 'Live Demo',
        'btn.code': 'View Code',
        'btn.article': 'Article',
        'btn.competitionArticle': 'Read Article',
        'btn.roboticsArticle': 'Robotics',
        'status.privateBackend': 'Private backend',
        'community.kicker': '04 // IMPACT & AWARDS',
        'community.title': 'Community & Achievements',
        'community.gdg': 'Active member and contributor in the GDG La Paz community, participating in tech events and collaborative software initiatives.',
        'community.hackathon': '2nd place winner at the UNIFRANZ Hackathon, demonstrating rapid problem-solving and engineering teamwork under pressure.',
        'community.badge': '2nd Place · Hackathon',
        'community.pressTitle': 'Interviews & Press',
        'community.pressDesc': 'UNIFRANZ blog & TikTok interview about the Laiso burnout project, plus press coverage from the local robotics competition.',
        'contact.kicker': "05 // LET'S CONNECT",
        'contact.title': 'Get in Touch',
        'contact.email': 'Email',
        'contact.phone': 'WhatsApp / Phone',
        'footer.rights': 'All rights reserved.',
        roles: [
            'Systems Engineering · 8th Semester',
            'Information Systems Analysis & Development',
            'Python, Django REST, Angular & PostgreSQL',
            'QA Automation & Remote IT Support'
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // 1. Language state & i18n engine
    let currentLang = localStorage.getItem('portfolio-lang') || 'es';
    if (!TRANSLATIONS[currentLang]) currentLang = 'es';

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimer = null;

    const typedRoleEl = document.getElementById('typed-role');

    const runTypewriter = () => {
        if (!typedRoleEl) return;
        const roles = TRANSLATIONS[currentLang].roles;
        const currentRole = roles[roleIndex % roles.length];

        if (prefersReducedMotion) {
            typedRoleEl.textContent = roles[0];
            return;
        }

        if (!isDeleting) {
            charIndex++;
            typedRoleEl.textContent = currentRole.slice(0, charIndex);
            if (charIndex >= currentRole.length) {
                isDeleting = true;
                typingTimer = setTimeout(runTypewriter, 1900);
                return;
            }
            typingTimer = setTimeout(runTypewriter, 45);
        } else {
            charIndex--;
            typedRoleEl.textContent = currentRole.slice(0, charIndex);
            if (charIndex <= 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingTimer = setTimeout(runTypewriter, 320);
                return;
            }
            typingTimer = setTimeout(runTypewriter, 25);
        }
    };

    const applyLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('portfolio-lang', lang);
        document.documentElement.lang = lang;
        document.title = TRANSLATIONS[lang].pageTitle;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const val = TRANSLATIONS[lang][key];
            if (typeof val === 'string') {
                el.textContent = val;
            }
        });

        document.querySelectorAll('.lang-opt').forEach((opt) => {
            opt.classList.toggle('active', opt.dataset.lang === lang);
        });

        clearTimeout(typingTimer);
        roleIndex = 0;
        charIndex = 0;
        isDeleting = false;
        runTypewriter();
    };

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            applyLanguage(currentLang === 'es' ? 'en' : 'es');
        });
    }
    applyLanguage(currentLang);

    // 2. Theme toggle (light default / dark option)
    const themeToggle = document.getElementById('theme-toggle');
    if (localStorage.getItem('portfolio-theme-mode') === 'dark') {
        document.body.classList.add('dark-theme');
    }
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-theme');
            localStorage.setItem('portfolio-theme-mode', isDark ? 'dark' : 'light');
        });
    }

    // 3. Mobile menu
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
        navLinks.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 4. Scroll progress, navbar & active section
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && maxScroll > 0) {
            scrollProgress.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
        }
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollTop > 30);
        }
        const pos = scrollTop + 150;
        sections.forEach((sec) => {
            const id = sec.getAttribute('id');
            if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
                navAnchors.forEach((a) => {
                    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
                });
            }
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 5. Category filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter || 'all';
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach((card) => {
                const cats = (card.dataset.category || '').split(/\s+/);
                const visible = filter === 'all' || cats.includes(filter);
                card.classList.toggle('hidden', !visible);
                if (visible) card.classList.add('is-visible');
            });
        });
    });

    // 6. Scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        revealEls.forEach((el) => {
            el.classList.add('reveal-ready');
            obs.observe(el);
        });
    }

    // 7. Interactive Spotlight + 3D Tilt + Magnetic Buttons + Hero Parallax
    if (!prefersReducedMotion) {
        document.querySelectorAll('.spotlight-card').forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);

                if (card.classList.contains('tilt-card')) {
                    const rx = ((y - rect.height / 2) / rect.height) * -6;
                    const ry = ((x - rect.width / 2) / rect.width) * 6;
                    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
                }
            });

            card.addEventListener('mouseleave', () => {
                if (card.classList.contains('tilt-card')) {
                    card.style.transform = '';
                }
            });
        });

        document.querySelectorAll('.magnetic').forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
                btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });

        const chips = document.querySelectorAll('.floating-chip');
        window.addEventListener('mousemove', (e) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            chips.forEach((chip) => {
                const factor = Number(chip.dataset.parallax || 12);
                chip.style.transform = `translate(${(nx * factor).toFixed(1)}px, ${(ny * factor).toFixed(1)}px)`;
            });
        }, { passive: true });
    }

    // 8. Interactive Neural / Vision Node Canvas
    const canvas = document.getElementById('neural-canvas');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        const mouse = { x: -9999, y: -9999 };
        const count = Math.min(55, Math.max(24, Math.floor((width * height) / 26000)));
        const nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.55,
            vy: (Math.random() - 0.5) * 0.55,
            r: Math.random() * 1.8 + 1.1
        }));

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        }, { passive: true });

        const tick = () => {
            ctx.clearRect(0, 0, width, height);
            const styles = getComputedStyle(document.body);
            const nodeRgb = styles.getPropertyValue('--canvas-node').trim() || '255, 90, 31';
            const lineRgb = styles.getPropertyValue('--canvas-line').trim() || '244, 244, 239';

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                const dxm = n.x - mouse.x;
                const dym = n.y - mouse.y;
                const distM = Math.hypot(dxm, dym);
                if (distM < 130 && distM > 1) {
                    n.x += (dxm / distM) * 0.85;
                    n.y += (dym / distM) * 0.85;
                }

                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${nodeRgb}, 0.55)`;
                ctx.fill();

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    if (dist < 135) {
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 135) * 0.14})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(tick);
        };
        tick();
    }
});
