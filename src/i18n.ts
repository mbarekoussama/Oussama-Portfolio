export type Locale = "en" | "fr";

export const messages = {
  en: {
    nav: { about: "About", projects: "Projects", experience: "Experience", education: "Education", more: "More", cv: "Download CV" },
    hero: { greeting: "Hello! 👋", intro: "I'm" },
    headings: { about: "About Me", skills: "Technical Skills", projects: "Projects", experience: "Experience", education: "Education", more: "More About Me", certifications: "Certifications", clubs: "Clubs & Associations", languages: "Languages" },
    skillGroups: { languages: "Programming Languages", frameworks: "Frameworks & Platforms", databases: "Databases", cloudDevOps: "Cloud & DevOps", aiML: "AI & Machine Learning", tools: "Tools" },
    about: "Full Stack Developer with a Bachelor's degree in Software Engineering and Information Systems, currently in the first year of a Master's in Data Science at the Faculty of Sciences of Monastir. During my final-year internship at Smart IT, I designed and developed QualiFlow, a web and mobile document management platform compliant with ISO 21001, using Angular and ASP.NET Core. Interested in Machine Learning and Deep Learning, I am open to opportunities in web, mobile and full-stack development.",
    projects: [
      { name: "QualiFlow – Document and Quality Management System (ISO 21001)", description: "Final-year project at Smart IT: a web and mobile document management platform for educational organizations, structured into eight functional modules. Includes JWT authentication, asynchronous messaging with RabbitMQ, an AI assistant powered by the Grok API, and Docker/Nginx deployment on a Linux VPS. The project also included a benchmark of Qualios, Qualipro and MasterControl.", skills: ["Angular 17", "ASP.NET Core (.NET 8)", "PostgreSQL", "RabbitMQ", "Ionic / Capacitor", "JWT", "Docker", "Nginx"] },
      { name: "Emploi-FSM – Timetable Management", description: "Web platform for managing schedules at the Faculty of Sciences of Monastir.", skills: ["Java", "Spring Boot", "Angular", "H2"] },
      { name: "WJob – Recruitment Application", description: "Mobile application connecting recruiters and candidates, with profile management and analytics dashboards.", skills: ["Flutter", "Django", "REST API"] },
      { name: "Edu Code – E-learning Platform", description: "Interactive platform with courses, quizzes, certificates and hands-on projects.", skills: ["PHP", "HTML", "CSS", "JavaScript", "Python"] },
      { name: "Personal Portfolio", description: "Website showcasing my background, skills and projects.", skills: ["React.js", "Bootstrap", "React Router"] },
    ],
    experience: [
      { title: "Final-Year Project Intern", company: "Smart IT (Smart Information Trade), Monastir", dateRange: "2026", bullets: ["Designed and developed QualiFlow, a web and mobile electronic document and quality management platform aligned with ISO 21001."] },
      { title: "Freelance Developer", company: "Freelance", dateRange: "June 2024 – Present", bullets: ["Develop frontend applications with React and Angular and backend applications with Java, Spring Boot and Python.", "Build mobile applications with Flutter and work with MySQL and MongoDB databases."] },
    ],
    education: [
      { degree: "Master's in Data Science, First Year", school: "Faculty of Sciences of Monastir", dateRange: "2026 – Present", achievements: [] },
      { degree: "Bachelor's Degree in Software Engineering and Information Systems", school: "Faculty of Sciences of Monastir", dateRange: "2023 – 2026", achievements: [] },
      { degree: "Baccalaureate in Mathematics", school: "Ali Bourguiba High School, Kalaa Kebira", dateRange: "2022 – 2023", achievements: [] },
    ],
    certifications: ["LFS116: PyTorch and Deep Learning for Decision Makers – Linux Foundation (Jan. 2026)", "LFEL1012: Secure AI/ML-Driven Software Development – Linux Foundation (Dec. 2025)", "LFS158: Introduction to Kubernetes – Linux Foundation (Jan. 2026)", "LFC108: Cybersecurity Essentials – Linux Foundation (Jan. 2026)", "LFD125: Security for Software Development Managers – Linux Foundation (Jan. 2026)", "LFW111: Introduction to Node.js – Linux Foundation (Dec. 2025)", "LFEL1004: Authentication & Authorization for Web/API – Linux Foundation (Nov. 2025)", "LFEL1011: OpenAPI Fundamentals – Linux Foundation (Nov. 2025)", "LFS184: Introduction to JavaScript Security – Linux Foundation (Nov. 2025)", "Introduction to Amazon S3 & EC2 – IBM Learning", "AI Ethics – IBM Learning"],
    clubs: ["IEEE Computer Society Club, FSM (2023–2026)", "FSM RoboTech Club (2023–2024)", "ING ENIM Robotics Club (2024–2026)"],
    languages: ["Arabic – Native", "French – Fluent", "English – Intermediate", "German – Intermediate"],
    contact: { title: "Contact Me", name: "Your Name", email: "Your Email", subject: "Subject", message: "Message", send: "Send Message", sending: "Sending...", success: "Message sent successfully! I will reply soon.", error: "Error sending message. Please try again.", placeholderMessage: "Your message here...", footer: "All rights reserved." },
  },
  fr: {
    nav: { about: "À propos", projects: "Projets", experience: "Expérience", education: "Formation", more: "En savoir plus", cv: "Télécharger le CV" },
    hero: { greeting: "Bonjour ! 👋", intro: "Je suis" },
    headings: { about: "À propos de moi", skills: "Compétences techniques", projects: "Projets", experience: "Expérience", education: "Formation", more: "En savoir plus", certifications: "Certifications", clubs: "Clubs et associations", languages: "Langues" },
    skillGroups: { languages: "Langages de programmation", frameworks: "Frameworks et plateformes", databases: "Bases de données", cloudDevOps: "Cloud et DevOps", aiML: "IA et machine learning", tools: "Outils" },
    about: "Développeur full stack, diplômé en ingénierie logicielle et systèmes d'information, je suis actuellement en première année de master en science des données à la Faculté des sciences de Monastir. Lors de mon stage de fin d'études chez Smart IT, j'ai conçu et développé QualiFlow, une plateforme web et mobile de gestion documentaire conforme à la norme ISO 21001, avec Angular et ASP.NET Core. Intéressé par le machine learning et le deep learning, je suis ouvert aux opportunités en développement web, mobile et full stack.",
    projects: [
      { name: "QualiFlow – Gestion documentaire et qualité (ISO 21001)", description: "Projet de fin d'études chez Smart IT : plateforme web et mobile de gestion documentaire destinée aux organismes de formation, organisée en huit modules fonctionnels. Elle intègre l'authentification JWT, la messagerie asynchrone avec RabbitMQ, un assistant IA basé sur l'API Grok et un déploiement Docker/Nginx sur un VPS Linux. Le projet comprend aussi une étude comparative de Qualios, Qualipro et MasterControl.", skills: ["Angular 17", "ASP.NET Core (.NET 8)", "PostgreSQL", "RabbitMQ", "Ionic / Capacitor", "JWT", "Docker", "Nginx"] },
      { name: "Emploi-FSM – Gestion des emplois du temps", description: "Plateforme web de gestion des emplois du temps de la Faculté des sciences de Monastir.", skills: ["Java", "Spring Boot", "Angular", "H2"] },
      { name: "WJob – Application de recrutement", description: "Application mobile mettant en relation recruteurs et candidats, avec gestion des profils et tableaux de bord analytiques.", skills: ["Flutter", "Django", "REST API"] },
      { name: "Edu Code – Plateforme d’apprentissage", description: "Plateforme interactive proposant des cours, des quiz, des certificats et des projets pratiques.", skills: ["PHP", "HTML", "CSS", "JavaScript", "Python"] },
      { name: "Portfolio personnel", description: "Site présentant mon parcours, mes compétences et mes projets.", skills: ["React.js", "Bootstrap", "React Router"] },
    ],
    experience: [
      { title: "Stagiaire de fin d’études", company: "Smart IT (Smart Information Trade), Monastir", dateRange: "2026", bullets: ["Conception et développement de QualiFlow, une plateforme web et mobile de gestion électronique des documents et de la qualité conforme à ISO 21001."] },
      { title: "Développeur freelance", company: "Freelance", dateRange: "Juin 2024 – Aujourd’hui", bullets: ["Développement front-end avec React et Angular et back-end avec Java, Spring Boot et Python.", "Développement mobile avec Flutter et utilisation de bases de données MySQL et MongoDB."] },
    ],
    education: [
      { degree: "Master en science des données, 1re année", school: "Faculté des sciences de Monastir", dateRange: "2026 – Aujourd’hui", achievements: [] },
      { degree: "Licence en ingénierie logicielle et systèmes d'information", school: "Faculté des sciences de Monastir", dateRange: "2023 – 2026", achievements: [] },
      { degree: "Baccalauréat en mathématiques", school: "Lycée Ali Bourguiba, Kalaa Kebira", dateRange: "2022 – 2023", achievements: [] },
    ],
    certifications: ["LFS116 : PyTorch et deep learning pour décideurs – Linux Foundation (janv. 2026)", "LFEL1012 : Développement logiciel sécurisé avec IA/ML – Linux Foundation (déc. 2025)", "LFS158 : Introduction à Kubernetes – Linux Foundation (janv. 2026)", "LFC108 : Essentiels de la cybersécurité – Linux Foundation (janv. 2026)", "LFD125 : Sécurité pour responsables du développement logiciel – Linux Foundation (janv. 2026)", "LFW111 : Introduction à Node.js – Linux Foundation (déc. 2025)", "LFEL1004 : Authentification et autorisation Web/API – Linux Foundation (nov. 2025)", "LFEL1011 : Fondamentaux d'OpenAPI – Linux Foundation (nov. 2025)", "LFS184 : Introduction à la sécurité JavaScript – Linux Foundation (nov. 2025)", "Introduction à Amazon S3 et EC2 – IBM Learning", "Éthique de l'IA – IBM Learning"],
    clubs: ["IEEE Computer Society Club, FSM (2023–2026)", "FSM RoboTech Club (2023–2024)", "ING ENIM Robotics Club (2024–2026)"],
    languages: ["Arabe – langue maternelle", "Français – courant", "Anglais – intermédiaire", "Allemand – intermédiaire"],
    contact: { title: "Me contacter", name: "Votre nom", email: "Votre adresse e-mail", subject: "Objet", message: "Message", send: "Envoyer le message", sending: "Envoi...", success: "Message envoyé ! Je vous répondrai bientôt.", error: "Erreur lors de l'envoi. Veuillez réessayer.", placeholderMessage: "Votre message...", footer: "Tous droits réservés." },
  },
} as const;

export const getMessages = (locale: Locale) => messages[locale];
