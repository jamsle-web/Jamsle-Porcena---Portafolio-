
/* TRADUCCIONES */
const translations = {
    es: {
        "hero.badge": "Disponible para proyectos", "hero.greet": "Hola, soy",
        "hero.desc": "Diseñador web y especialista en marketing digital apasionado por transformar ideas en identidades digitales sólidas. Combino diseño, tecnología e IA para hacer crecer tu marca.",
        "hero.btn_projects": "Ver proyectos", "hero.btn_contact": "Hablemos", "hero.btn_cv": "Descargar CV",

        "cv.marketing": "CV Marketing & Design",
        "cv.languages": "CV Especialista en Idiomas",
        "cv.transcriptionist": "CV Transcriptor Multilingüe",
        "cv.webdev": "CV Desarrollador Web y Marketing Digital",

        "about.title1": "Sobre", "about.title2": "mí", "about.h3": "Del Caribe al mundo digital",
        "about.p1": "Crecí entre culturas —francesa, haitiana y dominicana— y esa mezcla forma parte de cómo entiendo el diseño: como un puente entre lo que una marca quiere decir y cómo la gente realmente la percibe.",
        "about.p2": "Empecé programando páginas simples por curiosidad, y con el tiempo esa curiosidad se convirtió en una carrera enfocada en diseño web (UI/UX), optimización SEO y marketing basado en datos. Hoy combino diseño, tecnología e inteligencia artificial para ayudar a empresas y emprendedores a construir una identidad digital fuerte, funcional y memorable.",
        "about.p3": "Fuera de la pantalla, sigo aprendiendo constantemente: cada certificación, cada proyecto y cada cliente me enseña algo nuevo que llevo al siguiente trabajo.",

        "skills.title1": "Stack &", "skills.title2": "Habilidades", "skills.frontend": "Frontend", "skills.dev_title": "Desarrollo Creativo", "skills.dev_desc": "Interfaces inmersivas con HTML5, CSS3, JavaScript, Three.js y GSAP.",
        "skills.design": "Diseño", "skills.uiux_desc": "Sistemas visuales, prototipado y landing pages optimizadas.",
        "skills.tools": "Tools", "skills.tools_desc": "Figma, VS Code, WordPress, Webflow, Git.", "skills.workflow": "Workflow", "skills.spec_title": "Especialidades & Herramientas", "skills.ai": "IA & Edición",

        "values.title1": "Cómo", "values.title2": "Trabajo", "values.comm_title": "Comunicación clara", "values.comm_desc": "Sin tecnicismos innecesarios: te explico cada decisión.", "values.res_title": "Resultados medibles", "values.res_desc": "Cada diseño busca más conversiones y ventas.", "values.del_title": "Entrega puntual", "values.del_desc": "Los plazos acordados se cumplen.", "values.det_title": "Cuidado por el detalle", "values.det_desc": "Espaciados y colores hacen la diferencia.",

        "time.title1": "Mi", "time.title2": "Trayectoria", "time.1.title": "Inicios como freelancer", "time.1.desc": "Primeros proyectos de diseño web y marketing digital.", "time.2.title": "Certificaciones", "time.2.desc": "Website Design, AI Technology y Canva Design.", "time.3.title": "Marketing y datos", "time.3.desc": "Digital Marketing y Data Analytics.", "time.4.title": "Estudio digital", "time.4.desc": "JamsLab Studio: diseño, marketing y productos.",

        "proj.title1": "Proyectos", "proj.title2": "Destacados", "proj.filter_all": "Todos", "proj.filter_uiux": "UI/UX", "proj.filter_dev": "Desarrollo", "proj.filter_ecom": "E-commerce",
        "proj.demo": "Ver demo", "proj.aetheris.desc": "Experiencia web inmersiva con efecto glass, animaciones 3D y diseño futurista.",
        "proj.devpath.desc": "Plataforma educativa con hoja de ruta para desarrolladores web.", "proj.grooming.desc": "Tienda online premium con diseño elegante y minimalista.",
        "proj.santo.desc": "Rediseño de identidad digital para marca local.", "proj.studyflow.desc": "Aplicación educativa impulsada por IA.",
        "proj.urbano.desc": "Demo premium para cafetería con carrito funcional.", "proj.bk.desc": "Rediseño conceptual de interfaz web.",
        "proj.pizza.desc": "Landing page para una marca gastronómica, con una presentación digital enfocada en sus productos.",
        "proj.mannys.desc": "Sitio web gastronómico diseñado para presentar la identidad y la oferta de un restaurante.",

        /* SERVICIOS */
        "serv.eyebrow": "SOLUCIONES PROFESIONALES",
        "serv.title1": "Servicios y",
        "serv.title2": "soluciones digitales",
        "serv.intro": "Diseño y desarrollo soluciones digitales que ayudan a marcas y negocios a construir una presencia profesional, conectar con sus clientes y crecer.",

        "serv.catalog_label": "LO QUE PUEDO HACER POR TU PROYECTO",
        "serv.catalog_title": "Servicios profesionales",

        "serv.web_title": "Desarrollo web",
        "serv.web_desc": "Sitios web modernos, responsivos y funcionales diseñados para presentar tu negocio y convertir visitantes en clientes.",
        "serv.web_item1": "Landing pages y sitios corporativos",
        "serv.web_item2": "Webs para restaurantes y negocios",
        "serv.web_item3": "Tiendas online y diseño responsive",

        "serv.uiux_title": "Diseño UI/UX",
        "serv.uiux_desc": "Interfaces digitales intuitivas y atractivas que equilibran estética, funcionalidad y experiencia de usuario.",
        "serv.uiux_item1": "Diseño de interfaces web",
        "serv.uiux_item2": "Wireframes y prototipos",
        "serv.uiux_item3": "Sistemas visuales y componentes",

        "serv.brand_title": "Identidad visual",
        "serv.brand_desc": "Una identidad coherente y profesional para comunicar la personalidad de tu marca y diferenciarla.",
        "serv.brand_item1": "Diseño de logotipos",
        "serv.brand_item2": "Paletas de color y tipografías",
        "serv.brand_item3": "Guías básicas de identidad visual",

        "serv.marketing_title": "Marketing digital",
        "serv.marketing_desc": "Recursos y estrategias digitales para fortalecer tu presencia online y mejorar la comunicación de tu negocio.",
        "serv.marketing_item1": "Estrategia de presencia digital",
        "serv.marketing_item2": "Diseño de materiales promocionales",
        "serv.marketing_item3": "Email marketing y contenido",

        "serv.service_btn": "Consultar servicio",

        "serv.pricing_label": "OPCIONES PARA COMENZAR",
        "serv.pricing_title": "Paquetes de desarrollo",
        "serv.pricing_desc": "Opciones de referencia para proyectos con necesidades y alcances diferentes.",

        "serv.plan1_label": "PLAN INICIAL",
        "serv.plan1_name": "Landing Page",
        "serv.plan1_desc": "Para presentar un producto, servicio o negocio con una página profesional.",
        "serv.plan1_f1": "Diseño de 1 página",
        "serv.plan1_f2": "Diseño responsive",
        "serv.plan1_f4": "SEO básico",

        "serv.popular": "MÁS COMPLETO",
        "serv.plan2_name": "Sitio Web Completo",
        "serv.plan2_desc": "Para negocios que necesitan una presencia digital más completa y estructurada.",
        "serv.plan2_f1": "Hasta 5 páginas",
        "serv.plan2_f2": "Diseño personalizado",
        "serv.plan2_f4": "SEO + Analytics",

        "serv.plan3_label": "SOLUCIÓN INTEGRAL",
        "serv.plan3_name": "Marca + Marketing",
        "serv.plan3_desc": "Para marcas que buscan combinar presencia web, identidad visual y marketing.",
        "serv.plan3_f1": "Todo el plan Web",
        "serv.plan3_f2": "Logo + manual",
        "serv.plan3_f4": "SEO avanzado",

        "serv.btn": "Solicitar",
        "serv.pricing_note": "Los precios indicados son referencias iniciales. El presupuesto final depende del alcance, las funcionalidades y los requisitos de cada proyecto.",

        "serv.custom_label": "¿TIENES UNA IDEA DIFERENTE?",
        "serv.custom_title": "Construyamos una solución a tu medida.",
        "serv.custom_desc": "Si necesitas combinar varios servicios o desarrollar funcionalidades específicas, podemos definir una propuesta adaptada a los objetivos y necesidades de tu proyecto.",
        "serv.custom_btn": "Hablemos de tu proyecto",

        "cta.title1": "¿Trabajamos", "cta.title2": "Juntos?", "cta.desc": "Cuéntame tu idea y la hacemos realidad.",
        "contact.info_title": "Información de contacto", "contact.info_desc": "Puedes escribirme por cualquiera de estos medios o llenar el formulario.",
        "contact.form_name": "Nombre completo", "contact.form_email": "Correo electrónico", "contact.form_subject": "Asunto", "contact.form_message": "Cuéntame sobre tu proyecto...", "contact.form_submit": "Enviar mensaje",

        "footer.rights": "Todos los derechos reservados.", "footer.design": "Diseñado por",
        "nav.home": "Inicio", "nav.about": "Sobre mí", "nav.skills": "Skills", "nav.proj": "Proyectos", "nav.serv": "Servicios",
        "nav.process": "Cómo trabajo", "nav.journey": "Trayectoria",
        "nav.contact": "Contacto",
        "lang.fr": "Francés", "lang.pt": "Portugués", "lang.es": "Español", "lang.en": "Inglés", "lang.native": "Nativo", "lang.basic": "Básico", "lang.fluid": "Fluido", "lang.adv": "Avanzado (C1)", "lang.ht": "Creole"
    },

    en: {
        "hero.badge": "Available for projects", "hero.greet": "Hi, I'm",
        "hero.desc": "Web designer and digital marketing specialist passionate about transforming ideas into solid digital identities. I combine design, technology and AI to grow your brand.",
        "hero.btn_projects": "View projects", "hero.btn_contact": "Let's talk", "hero.btn_cv": "Download CV",

        "cv.marketing": "Marketing & Design CV",
        "cv.languages": "Languages Specialist CV",
        "cv.transcriptionist": "Multilingual Transcriptionist CV",
        "cv.webdev": "Web Developer & Digital Marketing CV",

        "about.title1": "About", "about.title2": "me", "about.h3": "From the Caribbean to the digital world",
        "about.p1": "I grew up between cultures —French, Haitian, and Dominican— and that mix is part of how I understand design: as a bridge between what a brand wants to say and how people actually perceive it.",
        "about.p2": "I started programming simple pages out of curiosity, and over time that curiosity turned into a career focused on web design (UI/UX), SEO optimization, and data-driven marketing. Today I combine design, technology, and artificial intelligence to help companies build a strong, functional, and memorable digital identity.",
        "about.p3": "Outside the screen, I keep learning constantly: every certification, every project, and every client teaches me something new that I bring to the next job.",

        "skills.title1": "Stack &", "skills.title2": "Skills", "skills.frontend": "Frontend", "skills.dev_title": "Creative Development", "skills.dev_desc": "Immersive interfaces with HTML5, CSS3, JavaScript, Three.js and GSAP.",
        "skills.design": "Design", "skills.uiux_desc": "Visual systems, prototyping and optimized landing pages.",
        "skills.tools": "Tools", "skills.tools_desc": "Figma, VS Code, WordPress, Webflow, Git.", "skills.workflow": "Workflow", "skills.spec_title": "Specialties & Tools", "skills.ai": "AI & Editing",

        "values.title1": "How", "values.title2": "I Work", "values.comm_title": "Clear communication", "values.comm_desc": "I explain every decision.", "values.res_title": "Results", "values.res_desc": "More conversions and sales.", "values.del_title": "On-time delivery", "values.del_desc": "Deadlines met.", "values.det_title": "Attention to detail", "values.det_desc": "The difference is in the details.",

        "time.title1": "My", "time.title2": "Journey", "time.1.title": "Beginnings", "time.1.desc": "First freelance projects.", "time.2.title": "Certifications", "time.2.desc": "Design and AI.", "time.3.title": "Marketing", "time.3.desc": "Data and strategy.", "time.4.title": "Studio", "time.4.desc": "JamsLab Studio.",

        "proj.title1": "Featured", "proj.title2": "Projects", "proj.filter_all": "All", "proj.filter_uiux": "UI/UX", "proj.filter_dev": "Development", "proj.filter_ecom": "E-commerce",
        "proj.demo": "Live demo", "proj.aetheris.desc": "Immersive web experience with glass effect, 3D animations and futuristic design.",
        "proj.devpath.desc": "Educational platform with roadmap for web developers.", "proj.grooming.desc": "Premium online store with elegant and minimalist design.",
        "proj.santo.desc": "Digital identity redesign for a local brand.", "proj.studyflow.desc": "AI-powered educational app.",
        "proj.urbano.desc": "Premium demo for coffee shop with functional cart.", "proj.bk.desc": "Conceptual web interface redesign.",
        "proj.pizza.desc": "Landing page for a food brand, featuring a digital presentation focused on its products.",
        "proj.mannys.desc": "Restaurant website designed to showcase the brand identity and food offering.",

        /* SERVICES */
        "serv.eyebrow": "PROFESSIONAL SOLUTIONS",
        "serv.title1": "Services &",
        "serv.title2": "digital solutions",
        "serv.intro": "I design and develop digital solutions that help brands and businesses build a professional online presence, connect with their customers and grow.",

        "serv.catalog_label": "WHAT I CAN DO FOR YOUR PROJECT",
        "serv.catalog_title": "Professional services",

        "serv.web_title": "Web development",
        "serv.web_desc": "Modern, responsive and functional websites designed to showcase your business and turn visitors into customers.",
        "serv.web_item1": "Landing pages and corporate websites",
        "serv.web_item2": "Websites for restaurants and businesses",
        "serv.web_item3": "Online stores and responsive design",

        "serv.uiux_title": "UI/UX design",
        "serv.uiux_desc": "Intuitive and engaging digital interfaces that balance aesthetics, functionality and user experience.",
        "serv.uiux_item1": "Web interface design",
        "serv.uiux_item2": "Wireframes and prototypes",
        "serv.uiux_item3": "Visual systems and components",

        "serv.brand_title": "Visual identity",
        "serv.brand_desc": "A consistent and professional identity that communicates your brand's personality and sets it apart.",
        "serv.brand_item1": "Logo design",
        "serv.brand_item2": "Color palettes and typography",
        "serv.brand_item3": "Basic visual identity guidelines",

        "serv.marketing_title": "Digital marketing",
        "serv.marketing_desc": "Digital resources and strategies to strengthen your online presence and improve your business communication.",
        "serv.marketing_item1": "Digital presence strategy",
        "serv.marketing_item2": "Promotional material design",
        "serv.marketing_item3": "Email marketing and content",

        "serv.service_btn": "Explore this service",

        "serv.pricing_label": "OPTIONS TO GET STARTED",
        "serv.pricing_title": "Development packages",
        "serv.pricing_desc": "Starting-point options for projects with different needs and scopes.",

        "serv.plan1_label": "STARTER PLAN",
        "serv.plan1_name": "Landing Page",
        "serv.plan1_desc": "For showcasing a product, service or business with a professional single-page website.",
        "serv.plan1_f1": "One-page design",
        "serv.plan1_f2": "Responsive design",
        "serv.plan1_f4": "Basic SEO",

        "serv.popular": "MOST COMPLETE",
        "serv.plan2_name": "Complete Website",
        "serv.plan2_desc": "For businesses that need a more complete and well-structured online presence.",
        "serv.plan2_f1": "Up to 5 pages",
        "serv.plan2_f2": "Custom design",
        "serv.plan2_f4": "SEO + Analytics",

        "serv.plan3_label": "ALL-IN-ONE SOLUTION",
        "serv.plan3_name": "Brand + Marketing",
        "serv.plan3_desc": "For brands looking to combine a website, visual identity and marketing.",
        "serv.plan3_f1": "Everything in the Web plan",
        "serv.plan3_f2": "Logo + brand guidelines",
        "serv.plan3_f4": "Advanced SEO",

        "serv.btn": "Request a quote",
        "serv.pricing_note": "The listed prices are starting estimates. The final quote depends on the scope, features and requirements of each project.",

        "serv.custom_label": "HAVE A DIFFERENT IDEA?",
        "serv.custom_title": "Let's build a solution tailored to your needs.",
        "serv.custom_desc": "If you need to combine several services or develop specific features, we can define a proposal tailored to your project's goals and requirements.",
        "serv.custom_btn": "Let's discuss your project",

        "cta.title1": "Shall we", "cta.title2": "Work Together?", "cta.desc": "Tell me your idea and we'll make it happen.",
        "contact.info_title": "Contact information", "contact.info_desc": "You can write to me through any of these means or fill out the form.",
        "contact.form_name": "Full name", "contact.form_email": "Email address", "contact.form_subject": "Subject", "contact.form_message": "Tell me about your project...", "contact.form_submit": "Send message",

        "footer.rights": "All rights reserved.", "footer.design": "Designed by",
        "nav.home": "Home", "nav.about": "About me", "nav.skills": "Skills", "nav.proj": "Projects", "nav.serv": "Services",
        "nav.process": "How I Work", "nav.journey": "Journey",
        "nav.contact": "Contact",
        "lang.fr": "French", "lang.pt": "Portuguese", "lang.es": "Spanish", "lang.en": "English", "lang.native": "Native", "lang.basic": "Basic", "lang.fluid": "Fluent", "lang.adv": "Advanced (C1)", "lang.ht": "Creole"
    },

    fr: {
        "hero.badge": "Disponible", "hero.greet": "Salut, je suis",
        "hero.desc": "Web designer et spécialiste en marketing digital passionné par la transformation d'idées en identités numériques solides.",
        "hero.btn_projects": "Voir projets", "hero.btn_contact": "Parlons-en", "hero.btn_cv": "Télécharger CV",

        "cv.marketing": "CV Marketing & Design",
        "cv.languages": "CV Spécialiste en Langues",
        "cv.transcriptionist": "CV Transcription multilingue",
        "cv.webdev": "CV Développeur Web & Marketing digital",

        "about.title1": "À propos", "about.title2": "de moi", "about.h3": "Des Caraïbes au monde numérique",
        "about.p1": "J'ai grandi entre les cultures —française, haïtienne et dominicaine— et ce mélange fait partie de ma façon de comprendre le design : comme un pont entre ce qu'une marque veut dire et comment les gens la perçoivent.",
        "about.p2": "J'ai commencé à programmer des pages simples par curiosité, et avec le temps, cette curiosité est devenue une carrière axée sur le web design (UI/UX), l'optimisation SEO et le marketing basé sur les données.",
        "about.p3": "En dehors de l'écran, j'apprends constamment : chaque certification, chaque projet et chaque client m'apprend quelque chose de nouveau.",

        "skills.title1": "Stack &", "skills.title2": "Compétences", "skills.frontend": "Frontend", "skills.dev_title": "Dév Créatif", "skills.dev_desc": "Interfaces immersives avec Three.js et GSAP.",
        "skills.design": "Design", "skills.uiux_desc": "Systèmes visuels et prototypage.",
        "skills.tools": "Outils", "skills.tools_desc": "Figma, VS Code, WordPress.", "skills.workflow": "Workflow", "skills.spec_title": "Spécialités", "skills.ai": "IA",

        "values.title1": "Comment", "values.title2": "Je Travaille", "values.comm_title": "Communication claire", "values.comm_desc": "J'explique chaque décision.", "values.res_title": "Résultats", "values.res_desc": "Plus de conversions.", "values.del_title": "Ponctualité", "values.del_desc": "Délais respectés.", "values.det_title": "Sens du détail", "values.det_desc": "La différence se trouve dans les détails.",

        "time.title1": "Mon", "time.title2": "Parcours", "time.1.title": "Débuts", "time.1.desc": "Premiers projets.", "time.2.title": "Certifs", "time.2.desc": "Design et IA.", "time.3.title": "Marketing", "time.3.desc": "Données.", "time.4.title": "Studio", "time.4.desc": "JamsLab Studio.",

        "proj.title1": "Projets", "proj.title2": "Phare", "proj.filter_all": "Tous", "proj.filter_uiux": "UI/UX", "proj.filter_dev": "Développement", "proj.filter_ecom": "E-commerce",
        "proj.demo": "Voir la démo", "proj.aetheris.desc": "Expérience web immersive avec effet verre et animations 3D.", "proj.devpath.desc": "Plateforme éducative pour développeurs.", "proj.grooming.desc": "Boutique premium au design élégant.", "proj.santo.desc": "Refonte d'identité numérique.", "proj.studyflow.desc": "Application éducative basée sur l'IA.", "proj.urbano.desc": "Démo premium pour café.", "proj.bk.desc": "Refonte conceptuelle.",
        "proj.pizza.desc": "Page d'accueil pour une marque gastronomique, mettant en valeur ses produits.",
        "proj.mannys.desc": "Site web de restaurant conçu pour présenter son identité et son offre culinaire.",

        /* SERVICES */
        "serv.eyebrow": "SOLUTIONS PROFESSIONNELLES",
        "serv.title1": "Services et",
        "serv.title2": "solutions numériques",
        "serv.intro": "Je conçois et développe des solutions numériques qui aident les marques et les entreprises à établir une présence professionnelle en ligne, à communiquer avec leurs clients et à se développer.",

        "serv.catalog_label": "CE QUE JE PEUX FAIRE POUR VOTRE PROJET",
        "serv.catalog_title": "Services professionnels",

        "serv.web_title": "Développement web",
        "serv.web_desc": "Des sites web modernes, adaptatifs et fonctionnels, conçus pour présenter votre activité et transformer les visiteurs en clients.",
        "serv.web_item1": "Pages d'atterrissage et sites institutionnels",
        "serv.web_item2": "Sites web pour restaurants et entreprises",
        "serv.web_item3": "Boutiques en ligne et design responsive",

        "serv.uiux_title": "Design UI/UX",
        "serv.uiux_desc": "Des interfaces numériques intuitives et attrayantes qui allient esthétique, fonctionnalité et expérience utilisateur.",
        "serv.uiux_item1": "Conception d'interfaces web",
        "serv.uiux_item2": "Wireframes et prototypes",
        "serv.uiux_item3": "Systèmes visuels et composants",

        "serv.brand_title": "Identité visuelle",
        "serv.brand_desc": "Une identité cohérente et professionnelle qui exprime la personnalité de votre marque et la distingue des autres.",
        "serv.brand_item1": "Création de logos",
        "serv.brand_item2": "Palettes de couleurs et typographies",
        "serv.brand_item3": "Guides de base d'identité visuelle",

        "serv.marketing_title": "Marketing digital",
        "serv.marketing_desc": "Des ressources et des stratégies numériques pour renforcer votre présence en ligne et améliorer la communication de votre entreprise.",
        "serv.marketing_item1": "Stratégie de présence numérique",
        "serv.marketing_item2": "Création de supports promotionnels",
        "serv.marketing_item3": "Marketing par e-mail et contenu",

        "serv.service_btn": "Découvrir ce service",

        "serv.pricing_label": "OPTIONS POUR COMMENCER",
        "serv.pricing_title": "Forfaits de développement",
        "serv.pricing_desc": "Des formules indicatives pour des projets aux besoins et aux périmètres différents.",

        "serv.plan1_label": "FORMULE DE DÉPART",
        "serv.plan1_name": "Landing Page",
        "serv.plan1_desc": "Pour présenter un produit, un service ou une entreprise sur une page professionnelle.",
        "serv.plan1_f1": "Conception d'une page",
        "serv.plan1_f2": "Design responsive",
        "serv.plan1_f4": "Référencement SEO de base",

        "serv.popular": "LA PLUS COMPLÈTE",
        "serv.plan2_name": "Site web complet",
        "serv.plan2_desc": "Pour les entreprises qui ont besoin d'une présence numérique plus complète et structurée.",
        "serv.plan2_f1": "Jusqu'à 5 pages",
        "serv.plan2_f2": "Design personnalisé",
        "serv.plan2_f4": "SEO + Analytics",

        "serv.plan3_label": "SOLUTION COMPLÈTE",
        "serv.plan3_name": "Marque + Marketing",
        "serv.plan3_desc": "Pour les marques qui souhaitent associer site web, identité visuelle et marketing.",
        "serv.plan3_f1": "Tout le contenu du forfait Web",
        "serv.plan3_f2": "Logo + charte graphique",
        "serv.plan3_f4": "Référencement SEO avancé",

        "serv.btn": "Demander un devis",
        "serv.pricing_note": "Les prix indiqués sont des estimations de départ. Le devis final dépend du périmètre, des fonctionnalités et des exigences de chaque projet.",

        "serv.custom_label": "VOUS AVEZ UNE AUTRE IDÉE ?",
        "serv.custom_title": "Construisons une solution sur mesure.",
        "serv.custom_desc": "Si vous souhaitez combiner plusieurs services ou développer des fonctionnalités spécifiques, nous pouvons définir une proposition adaptée aux objectifs et aux besoins de votre projet.",
        "serv.custom_btn": "Parlons de votre projet",

        "cta.title1": "Travaillons", "cta.title2": "Ensemble ?", "cta.desc": "Réalisons votre idée.",
        "contact.info_title": "Informations de contact", "contact.info_desc": "Vous pouvez m'écrire par ces moyens ou remplir le formulaire.",
        "contact.form_name": "Nom complet", "contact.form_email": "Adresse e-mail", "contact.form_subject": "Sujet", "contact.form_message": "Parlez-moi de votre projet...", "contact.form_submit": "Envoyer le message",

        "footer.rights": "Droits réservés.", "footer.design": "Conçu par",
        "nav.home": "Accueil", "nav.about": "À propos", "nav.skills": "Compétences", "nav.proj": "Projets", "nav.serv": "Services",
        "nav.process": "Ma méthode", "nav.journey": "Parcours",
        "nav.contact": "Contact",
        "lang.fr": "Français", "lang.pt": "Portugais", "lang.es": "Espagnol", "lang.en": "Anglais", "lang.native": "Natif", "lang.basic": "Basique", "lang.fluid": "Courant", "lang.adv": "Avancé (C1)", "lang.ht": "Créole"
    },

    pt: {
        "hero.badge": "Disponível", "hero.greet": "Olá, sou",
        "hero.desc": "Web designer e especialista em marketing digital apaixonado por transformar ideias em identidades digitais sólidas.",
        "hero.btn_projects": "Ver projetos", "hero.btn_contact": "Vamos conversar", "hero.btn_cv": "Baixar CV",

        "cv.marketing": "CV Marketing & Design",
        "cv.languages": "CV Especialista em Idiomas",
        "cv.transcriptionist": "CV Transcrição Multilíngue",
        "cv.webdev": "CV Desenvolvedor Web & Marketing Digital",

        "about.title1": "Sobre", "about.title2": "mim", "about.h3": "Do Caribe para o mundo digital",
        "about.p1": "Cresci entre culturas —francesa, haitiana e dominicana— e essa mistura faz parte de como entendo o design: como uma ponte entre o que uma marca quer dizer e como as pessoas realmente a percebem.",
        "about.p2": "Comecei a programar páginas simples por curiosidade, e com o tempo essa curiosidade se tornou uma carreira focada em web design (UI/UX), otimização de SEO e marketing baseado em dados.",
        "about.p3": "Fora da tela, continuo aprendendo constantemente: cada certificação, cada projeto e cada cliente me ensina algo novo.",

        "skills.title1": "Stack &", "skills.title2": "Habilidades", "skills.frontend": "Frontend", "skills.dev_title": "Dev Criativo", "skills.dev_desc": "Interfaces imersivas com Three.js e GSAP.",
        "skills.design": "Design", "skills.uiux_desc": "Sistemas visuais e prototipagem.",
        "skills.tools": "Ferramentas", "skills.tools_desc": "Figma, VS Code, WordPress.", "skills.workflow": "Workflow", "skills.spec_title": "Especialidades", "skills.ai": "IA",

        "values.title1": "Como", "values.title2": "Trabalho", "values.comm_title": "Comunicação clara", "values.comm_desc": "Explico cada decisão.", "values.res_title": "Resultados", "values.res_desc": "Mais conversões.", "values.del_title": "Pontualidade", "values.del_desc": "Prazos cumpridos.", "values.det_title": "Atenção aos detalhes", "values.det_desc": "A diferença está nos detalhes.",

        "time.title1": "Minha", "time.title2": "Trajetória", "time.1.title": "Inícios", "time.1.desc": "Primeiros projetos.", "time.2.title": "Certificações", "time.2.desc": "Design e IA.", "time.3.title": "Marketing", "time.3.desc": "Dados.", "time.4.title": "Estúdio", "time.4.desc": "JamsLab Studio.",

        "proj.title1": "Projetos", "proj.title2": "Destaque", "proj.filter_all": "Todos", "proj.filter_uiux": "UI/UX", "proj.filter_dev": "Desenvolvimento", "proj.filter_ecom": "E-commerce",
        "proj.demo": "Ver demo", "proj.aetheris.desc": "Experiência web imersiva com efeito glass e animações 3D.", "proj.devpath.desc": "Plataforma educacional para desenvolvedores.", "proj.grooming.desc": "Loja online premium com design elegante.", "proj.santo.desc": "Redesign de identidade digital.", "proj.studyflow.desc": "Aplicativo educacional com IA.", "proj.urbano.desc": "Demo premium para cafeteria.", "proj.bk.desc": "Redesign conceitual.",
        "proj.pizza.desc": "Landing page para uma marca gastronômica, com apresentação digital focada em seus produtos.",
        "proj.mannys.desc": "Site de restaurante desenvolvido para apresentar a identidade da marca e sua oferta gastronômica.",

        /* SERVIÇOS */
        "serv.eyebrow": "SOLUÇÕES PROFISSIONAIS",
        "serv.title1": "Serviços e",
        "serv.title2": "soluções digitais",
        "serv.intro": "Desenvolvo soluções digitais que ajudam marcas e empresas a construir uma presença profissional, conectar-se com seus clientes e crescer.",

        "serv.catalog_label": "O QUE POSSO FAZER PELO SEU PROJETO",
        "serv.catalog_title": "Serviços profissionais",

        "serv.web_title": "Desenvolvimento web",
        "serv.web_desc": "Sites modernos, responsivos e funcionais, desenvolvidos para apresentar seu negócio e transformar visitantes em clientes.",
        "serv.web_item1": "Landing pages e sites institucionais",
        "serv.web_item2": "Sites para restaurantes e empresas",
        "serv.web_item3": "Lojas virtuais e design responsivo",

        "serv.uiux_title": "Design UI/UX",
        "serv.uiux_desc": "Interfaces digitais intuitivas e atraentes que equilibram estética, funcionalidade e experiência do usuário.",
        "serv.uiux_item1": "Design de interfaces web",
        "serv.uiux_item2": "Wireframes e protótipos",
        "serv.uiux_item3": "Sistemas visuais e componentes",

        "serv.brand_title": "Identidade visual",
        "serv.brand_desc": "Uma identidade consistente e profissional para comunicar a personalidade da sua marca e diferenciá-la.",
        "serv.brand_item1": "Design de logotipos",
        "serv.brand_item2": "Paletas de cores e tipografia",
        "serv.brand_item3": "Guias básicos de identidade visual",

        "serv.marketing_title": "Marketing digital",
        "serv.marketing_desc": "Recursos e estratégias digitais para fortalecer sua presença online e melhorar a comunicação do seu negócio.",
        "serv.marketing_item1": "Estratégia de presença digital",
        "serv.marketing_item2": "Design de materiais promocionais",
        "serv.marketing_item3": "E-mail marketing e conteúdo",

        "serv.service_btn": "Consultar serviço",

        "serv.pricing_label": "OPÇÕES PARA COMEÇAR",
        "serv.pricing_title": "Pacotes de desenvolvimento",
        "serv.pricing_desc": "Opções de referência para projetos com diferentes necessidades e escopos.",

        "serv.plan1_label": "PLANO INICIAL",
        "serv.plan1_name": "Landing Page",
        "serv.plan1_desc": "Para apresentar um produto, serviço ou negócio com uma página profissional.",
        "serv.plan1_f1": "Design de uma página",
        "serv.plan1_f2": "Design responsivo",
        "serv.plan1_f4": "SEO básico",

        "serv.popular": "MAIS COMPLETO",
        "serv.plan2_name": "Site completo",
        "serv.plan2_desc": "Para empresas que precisam de uma presença digital mais completa e estruturada.",
        "serv.plan2_f1": "Até 5 páginas",
        "serv.plan2_f2": "Design personalizado",
        "serv.plan2_f4": "SEO + Analytics",

        "serv.plan3_label": "SOLUÇÃO INTEGRAL",
        "serv.plan3_name": "Marca + Marketing",
        "serv.plan3_desc": "Para marcas que desejam combinar presença na web, identidade visual e marketing.",
        "serv.plan3_f1": "Tudo do pacote Web",
        "serv.plan3_f2": "Logotipo + manual da marca",
        "serv.plan3_f4": "SEO avançado",

        "serv.btn": "Solicitar orçamento",
        "serv.pricing_note": "Os preços indicados são valores iniciais de referência. O orçamento final depende do escopo, das funcionalidades e dos requisitos de cada projeto.",

        "serv.custom_label": "TEM UMA IDEIA DIFERENTE?",
        "serv.custom_title": "Vamos construir uma solução sob medida.",
        "serv.custom_desc": "Se você precisa combinar vários serviços ou desenvolver funcionalidades específicas, podemos definir uma proposta adaptada aos objetivos e às necessidades do seu projeto.",
        "serv.custom_btn": "Vamos conversar sobre seu projeto",

        "cta.title1": "Vamos", "cta.title2": "Trabalhar?", "cta.desc": "Realizaremos sua ideia.",
        "contact.info_title": "Informações de contato", "contact.info_desc": "Você pode me escrever por qualquer um destes meios ou preencher o formulário.",
        "contact.form_name": "Nome completo", "contact.form_email": "E-mail", "contact.form_subject": "Assunto", "contact.form_message": "Conte-me sobre seu projeto...", "contact.form_submit": "Enviar mensagem",

        "footer.rights": "Direitos reservados.", "footer.design": "Desenvolvido por",
        "nav.home": "Início", "nav.about": "Sobre mim", "nav.skills": "Habilidades", "nav.proj": "Projetos", "nav.serv": "Serviços",
        "nav.process": "Como trabalho", "nav.journey": "Trajetória",
        "nav.contact": "Contato",
        "lang.fr": "Francês", "lang.pt": "Português", "lang.es": "Espanhol", "lang.en": "Inglês", "lang.native": "Nativo", "lang.basic": "Básico", "lang.fluid": "Fluente", "lang.adv": "Avançado (C1)", "lang.ht": "Crioulo"
    }
};


/* THREE.JS */
const canvas = document.querySelector('#webgl-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

const particlesGeo = new THREE.BufferGeometry();
const particlesCount = 400;
const posArray = new Float32Array(particlesCount * 3);
for (let i = 0; i < particlesCount * 3; i++) posArray[i] = (Math.random() - 0.5) * 18;
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({ size: 0.03, color: 0xa8b9cc, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending });
const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
scene.add(particlesMesh);

const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 1), new THREE.MeshBasicMaterial({ color: 0xa8b9cc, wireframe: true, transparent: true, opacity: 0.15 }));
sphere.position.set(2.5, 0, -2);
scene.add(sphere);

const sphere2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), new THREE.MeshBasicMaterial({ color: 0xc4a8cc, wireframe: true, transparent: true, opacity: 0.1 }));
sphere2.position.set(-2.5, -1, -2);
scene.add(sphere2);

let reqId;
const clock = new THREE.Clock();
function animate() {
    reqId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    particlesMesh.rotation.y = t * 0.04;
    sphere.rotation.y = t * 0.12;
    sphere2.rotation.y = -t * 0.15;
    renderer.render(scene, camera);
}
animate();

document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(reqId);
    else animate();
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

/* LENIS */
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true
});

gsap.registerPlugin(ScrollTrigger);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

/* TYPEWRITER HERO */
document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('typewriter-text');
    if (!textElement) return;
    
    const fullText = "Jamsle Porcena";
    textElement.textContent = '';
    textElement.style.borderRight = '3px solid var(--accent)';
    textElement.style.paddingRight = '4px';
    
    let i = 0;
    function typeWriter() {
        if (i < fullText.length) {
            textElement.textContent += fullText.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        } else {
            setTimeout(() => {
                textElement.style.borderRight = 'none';
            }, 2000);
        }
    }
    setTimeout(typeWriter, 1200);
});

/* TRADUCCIONES LOGIC */
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
langBtn.addEventListener('click', () => langMenu.classList.toggle('active'));
document.addEventListener('click', (e) => { if(!langBtn.contains(e.target) && !langMenu.contains(e.target)) langMenu.classList.remove('active'); });

function setLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) el.innerHTML = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) el.placeholder = translations[lang][key];
    });
    langMenu.classList.remove('active');
}
document.querySelectorAll('.lang-opt').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});


/* ===== CV MENU — ACCESSIBLE INTERACTION ===== */

const cvBtn = document.getElementById('cvBtn');
const cvMenu = document.getElementById('cvMenu');

if (cvBtn && cvMenu) {

    const setCvMenuState = (isOpen) => {
        cvMenu.classList.toggle('active', isOpen);
        cvBtn.setAttribute('aria-expanded', String(isOpen));
    };

    // Abrir y cerrar desde el botón
    cvBtn.addEventListener('click', (e) => {
        e.stopPropagation();

        const isOpen = cvMenu.classList.contains('active');
        setCvMenuState(!isOpen);
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (
            !cvBtn.contains(e.target) &&
            !cvMenu.contains(e.target)
        ) {
            setCvMenuState(false);
        }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cvMenu.classList.contains('active')) {
            setCvMenuState(false);
            cvBtn.focus();
        }
    });

    // Cerrar al seleccionar un CV
    cvMenu.querySelectorAll('.cv-opt').forEach(link => {
        link.addEventListener('click', () => {
            setCvMenuState(false);
        });
    });
}

/* BARRA DE PROGRESO Y HEADER */
const mainHeader = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById('scroll-progress').style.width = scrollPercent + '%';

    if (window.scrollY > 50) {
        mainHeader.classList.add('scrolled');
    } else {
        mainHeader.classList.remove('scrolled');
    }
});



/* ===== ANIMACIONES GSAP ===== */
document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);



/* ===== INTRO PROFESIONAL — JAMSLE PORCENA ===== */

const loader = document.querySelector('.loader');
const intro = gsap.timeline({ paused: true });

if (loader) {
    // Contenedor principal de la introducción.
    const introContent = document.createElement('div');
    introContent.className = 'loader-intro-content';

    // Nombre animado.
    const nameText = document.createElement('span');
    nameText.className = 'loader-name-intro__text';

    // Mensaje de bienvenida.
    const welcomeText = document.createElement('span');
    welcomeText.className = 'loader-welcome-text';
    welcomeText.textContent = 'BIENVENIDO A MI PORTAFOLIO PROFESIONAL';

    // Especialidades.
    const roleText = document.createElement('span');
    roleText.className = 'loader-role-text';
    roleText.textContent = 'Desarrollo Web  ·  Diseño UI/UX  ·  Marketing Digital';

    introContent.append(nameText, welcomeText, roleText);
    loader.appendChild(introContent);

    // Composición visual.
    gsap.set(introContent, {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '24px',
        zIndex: 20,
        gap: '18px'
    });

        // Nombre principal: identidad visual premium.
    gsap.set(nameText, {
        fontFamily: "'Syne', sans-serif",
        fontSize: 'clamp(2.8rem, 9vw, 7rem)',
        fontWeight: 800,
        letterSpacing: '-0.065em',
        lineHeight: 1.05,
        color: '#DAF1DE',
        whiteSpace: 'nowrap',
        borderRight: '2px solid #8EB69B',
        paddingRight: '9px',
        textShadow: '0 0 45px rgba(142, 182, 155, 0.18)'
    });

    // Estado inicial de los textos secundarios.
    gsap.set([welcomeText, roleText], {
        opacity: 0,
        y: 12
    });

    // Mensaje de bienvenida.
    gsap.set(welcomeText, {
        fontFamily: "'Inter', sans-serif",
        fontSize: 'clamp(0.7rem, 1.3vw, 0.85rem)',
        fontWeight: 700,
        letterSpacing: '0.22em',
        lineHeight: 1.7,
        color: '#8EB69B'
    });

    // Especialidades profesionales.
    gsap.set(roleText, {
        fontFamily: "'Inter', sans-serif",
        fontSize: 'clamp(0.85rem, 1.7vw, 1.1rem)',
        fontWeight: 500,
        letterSpacing: '0.025em',
        lineHeight: 1.8,
        color: '#DAF1DE'
    });
    // Escritura del nombre, carácter por carácter.
    const fullName = 'Jamsle Porcena';

    [...fullName].forEach((character, index) => {
        intro.call(() => {
            nameText.textContent += character;
        }, null, index * 0.09);
    });

    // Pausa después de escribir el nombre.
    intro.to({}, { duration: 0.4 });

    // Aparición del mensaje de bienvenida.
    intro.to(welcomeText, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    });

    // Aparición de las especialidades.
    intro.to(roleText, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power3.out'
    }, '-=0.25');

    // Tiempo para leer la presentación.
    intro.to({}, { duration: 1 });

    // Despedida de la introducción.
    intro.to(introContent, {
        opacity: 0,
        y: -15,
        duration: 0.45,
        ease: 'power2.in'
    });

    // Entrada del portafolio.
    intro.to(loader, {
        y: '-100%',
        duration: 0.8,
        ease: 'power4.inOut'
    });

    // Entrada del Hero.
    intro.from('.hero-panel', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.35');
}

/* ===== FADE-UP GENERAL ===== */

const generalFadeElements = gsap.utils
    .toArray('.fade-up')
    .filter(element =>
        !element.closest('#timeline') &&
        !element.closest('.pricing-grid') &&
        !element.closest('.contact-grid')
    );

if (generalFadeElements.length) {
    intro.from(generalFadeElements, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out'
    }, '-=0.6');
}

// Iniciar la secuencia.
intro.play();



    /* TÍTULOS REVEAL */
    gsap.utils.toArray('.reveal-text').forEach((element) => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                once: true
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    /* PROYECTOS */
    if (document.querySelector('.projects-grid')) {
        gsap.from('.project-card', {
            scrollTrigger: {
                trigger: '.projects-grid',
                start: 'top 85%',
                once: true
            },
            y: 60,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }

    /* SERVICIOS */
    if (document.querySelector('.pricing-grid')) {
        gsap.from('.pricing-card', {
            scrollTrigger: {
                trigger: '.pricing-grid',
                start: 'top 85%',
                once: true
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }

    /* CONTACTO */
    if (document.querySelector('.contact-grid')) {
        gsap.from('.contact-info, .contact-form', {
            scrollTrigger: {
                trigger: '.contact-grid',
                start: 'top 85%',
                once: true
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });
    }

    /* ===== TIMELINE — ANIMACIÓN AVANZADA ===== */
    const timeline = document.querySelector('.timeline');

    if (timeline) {
        const timelineItems = timeline.querySelectorAll('.timeline-item');

        /* Progreso de la línea central */
        gsap.to(timeline, {
            '--timeline-progress': 1,
            ease: 'none',
            scrollTrigger: {
                trigger: timeline,
                start: 'top 70%',
                end: 'bottom 70%',
                scrub: 0.8
            }
        });

        /* Entrada individual de cada tarjeta */
        timelineItems.forEach((item, index) => {
            const fromLeft = index % 2 === 0;

            gsap.fromTo(item,
                {
                    autoAlpha: 0,
                    x: fromLeft ? -45 : 45,
                    y: 25,
                    filter: 'blur(5px)'
                },
                {
                    autoAlpha: 1,
                    x: 0,
                    y: 0,
                    filter: 'blur(0px)',
                    duration: 0.9,
                    ease: 'power3.out',
                    clearProps: 'filter',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        once: true
                    }
                }
            );
        });
    }

});


/* PARALLAX CÁMARA */
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    gsap.to(camera.position, { x: x * 0.5, y: -y * 0.5, duration: 1.5, ease: 'power2.out' });
});

/* FILTROS PROYECTOS */
const filterBtns = document.querySelectorAll('.filter-tabs button');
const projectCards = document.querySelectorAll('.projects-grid .project-card');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
            const categories = (card.getAttribute('data-category') || '').split(' ');
            if (filter === 'all' || categories.includes(filter)) {
                card.classList.remove('hidden');
                gsap.fromTo(card, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4 });
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

/* NAV SCROLL */
const navLinks = document.querySelectorAll('.nav-link, .header-nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelectorAll(`a[href="${target}"]`).forEach(l => l.classList.add('active'));
        if (target && target !== '#') {
            const el = document.querySelector(target);
            if (el) lenis.scrollTo(el, { offset: -20 });
        }
    });
});

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + window.innerHeight / 2;
    sections.forEach(sec => {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelectorAll(`a[href="#${sec.id}"]`).forEach(l => l.classList.add('active'));
        }
    });
});
/* ===== PROFILE BADGE — COPY EMAIL ===== */

const copyEmailBtn = document.querySelector('.profile-card__copy');

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.dataset.copyEmail;
        const label = copyEmailBtn.querySelector('span');

        if (!email || !label) return;

        try {
            await navigator.clipboard.writeText(email);

            label.textContent = 'Copied!';
            copyEmailBtn.classList.add('is-copied');

            window.setTimeout(() => {
                label.textContent = 'Copy Email';
                copyEmailBtn.classList.remove('is-copied');
            }, 1800);

        } catch (error) {
            label.textContent = 'Copy failed';

            window.setTimeout(() => {
                label.textContent = 'Copy Email';
            }, 1800);
        }
    });
}
