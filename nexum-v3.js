const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const translations = {
  en: {
    "page.title": "NEXUM | Corporate AI Systems Implementation",
    "page.description": "NEXUM helps companies implement AI systems, workflow automation, CRM optimization, analytics dashboards, integrations, and internal AI assistants to improve operations and business visibility.",
    "nav.problems": "Problems",
    "nav.systems": "Systems",
    "nav.process": "Process",
    "nav.contact": "Contact",
    "nav.useCases": "Use cases",
    "nav.audience": "Audience",

    "hero.eyebrow": "Corporate AI systems implementation",
    "hero.title": "We implement AI systems for workflows, automation, and business visibility.",
    "hero.text": "NEXUM designs and implements AI workflows, dashboards, CRM automations, and internal systems that reduce manual work and improve execution.",
    "hero.cta1": "Request an implementation plan",
    "hero.cta2": "View use cases",
    "hero.trust1": "Workflow automation",
    "hero.trust2": "CRM optimization",
    "hero.trust3": "Reporting infrastructure",
    "hero.proofLabel": "Core implementation areas",
    "hero.proof1": "CRM and sales systems",
    "hero.proof2": "Executive dashboards",
    "hero.proof3": "Internal AI assistants",
    "hero.proof4": "Tool integrations",

    "arch.headerLabel": "Systems architecture",
    "arch.headerStrong": "NEXUM implementation model",
    "arch.leftTitle": "Existing tools",
    "arch.crm": "CRM",
    "arch.email": "Email",
    "arch.documents": "Documents",
    "arch.spreadsheets": "Spreadsheets",
    "arch.layer": "Implementation layer",
    "arch.layerSmall": "AI systems · automation · integration",
    "arch.rightTitle": "Business systems",
    "arch.automation": "Automation",
    "arch.reporting": "Reporting",
    "arch.leadManagement": "Lead management",
    "arch.aiAssistant": "Internal AI assistant",

    "intro.eyebrow": "What NEXUM does",
    "intro.title": "From fragmented workflows to connected business systems.",
    "intro.text": "We help companies connect their tools, automate repetitive workflows, improve reporting infrastructure, and create practical AI systems that support daily business execution.",


    "credibility.item1": "Workflow automation",
    "credibility.item2": "CRM systems",
    "credibility.item3": "Analytics dashboards",
    "credibility.item4": "Internal AI assistants",
    "credibility.item5": "Tool integrations",
    "credibility.item6": "Reporting infrastructure",

    "usecases.eyebrow": "Use cases",
    "usecases.title": "Practical AI systems for common operational needs.",
    "usecases.text": "NEXUM is built for companies that want specific business processes improved, automated, or connected.",
    "usecases.card1Tag": "Sales operations",
    "usecases.card1Title": "Lead capture and follow-up automation",
    "usecases.card1Text": "Automate lead intake, qualification, CRM updates, reminders, and follow-up workflows.",
    "usecases.card2Tag": "Management visibility",
    "usecases.card2Title": "Executive reporting dashboard",
    "usecases.card2Text": "Centralize operational and commercial metrics into a clear dashboard for faster decision-making.",
    "usecases.card3Tag": "Internal knowledge",
    "usecases.card3Title": "Company AI knowledge assistant",
    "usecases.card3Text": "Give teams structured access to company documents, procedures, FAQs, and internal knowledge.",
    "usecases.card4Tag": "Operations",
    "usecases.card4Title": "Document and admin automation",
    "usecases.card4Text": "Reduce repetitive document handling, report generation, and manual administrative work.",

    "dark.eyebrow": "Operational infrastructure",
    "dark.title": "Connect your tools, workflows, and data into one operational system.",
    "dark.text": "We help companies build the infrastructure needed to automate processes, centralize reporting, and improve decision-making across teams.",

    "panel.header": "Operational control panel",
    "panel.workflowStatus": "Workflow status",
    "panel.leadRouting": "Lead routing",
    "panel.reportGeneration": "Report generation",
    "panel.crmUpdate": "CRM update",
    "panel.active": "Active",
    "panel.monitored": "Monitored",
    "panel.dataVisibility": "Data visibility",
    "panel.centralized": "Centralized",
    "panel.manualProcesses": "Manual processes",
    "panel.reduced": "Reduced",
    "panel.connectedSystems": "Connected systems",
    "panel.dashboard": "Dashboard",


    "audience.eyebrow": "Who we work with",
    "audience.title": "Built for companies that are growing faster than their systems.",
    "audience.text": "NEXUM is best for companies already using tools like CRM, spreadsheets, dashboards, email, or internal documents — but needing those systems to work together more effectively.",
    "audience.card1Title": "Growing service businesses",
    "audience.card1Text": "Companies that need better lead management, follow-up automation, and reporting visibility.",
    "audience.card2Title": "E-commerce and consumer brands",
    "audience.card2Text": "Teams that need dashboards, customer workflows, CRM automations, and operational systems.",
    "audience.card3Title": "Operational teams",
    "audience.card3Text": "Teams that need internal processes, documentation, reporting, and AI support tools.",

    "problems.eyebrow": "Problems we solve",
    "problems.title": "Operational gaps that slow companies down.",
    "problems.text": "We focus on the areas where better systems create measurable business improvement.",
    "problems.card1Title": "Manual workflows",
    "problems.card1Text": "Repetitive tasks reduce team speed and create unnecessary operational cost.",
    "problems.card2Title": "Disconnected tools",
    "problems.card2Text": "Data is spread across CRMs, spreadsheets, documents, dashboards, and inboxes.",
    "problems.card3Title": "Limited visibility",
    "problems.card3Text": "Leaders lack a clear view of performance, bottlenecks, and next actions.",
    "problems.card4Title": "Inconsistent follow-up",
    "problems.card4Text": "Leads and customer processes are not always tracked, routed, or followed up systematically.",

    "systems.eyebrow": "Systems we build",
    "systems.title": "AI, automation, and data systems built around business execution.",
    "systems.text": "Each system is designed to solve a specific operational problem and fit into the tools your company already uses.",
    "systems.card1Title": "Workflow automation",
    "systems.card1Text": "Automate repetitive operational tasks across reporting, documents, internal approvals, and customer processes.",
    "systems.card2Title": "CRM and sales systems",
    "systems.card2Text": "Improve lead capture, qualification, follow-up, and pipeline visibility.",
    "systems.card3Title": "Analytics dashboards",
    "systems.card3Text": "Centralize key metrics so leadership can understand performance and make faster decisions.",
    "systems.card4Title": "Internal AI assistants",
    "systems.card4Text": "Provide teams with structured access to company knowledge, processes, documents, and answers.",
    "systems.card5Title": "Document and reporting automation",
    "systems.card5Text": "Reduce manual document handling and standardize recurring reporting workflows.",
    "systems.card6Title": "Tool integrations",
    "systems.card6Text": "Connect existing software so information moves reliably across the business.",


    "example.eyebrow": "Example implementation",
    "example.title": "How a fragmented lead process becomes a connected system.",
    "example.text": "A practical example of how NEXUM turns a common operational problem into a structured AI-enabled workflow.",
    "example.problemLabel": "Problem",
    "example.problemTitle": "Manual and inconsistent lead handling",
    "example.problemText": "Leads arrive through forms, email, and social channels, but qualification and follow-up depend on manual action.",
    "example.systemLabel": "NEXUM system",
    "example.systemTitle": "Automated lead operations workflow",
    "example.system1": "Lead capture form",
    "example.system2": "AI qualification logic",
    "example.system3": "CRM update",
    "example.system4": "Follow-up sequence",
    "example.system5": "Lead status dashboard",
    "example.outcomeLabel": "Outcome",
    "example.outcomeTitle": "Cleaner pipeline and better visibility",
    "example.outcomeText": "The team responds faster, tracks every lead, reduces admin work, and gets clearer reporting on pipeline activity.",

    "process.eyebrow": "Engagement model",
    "process.title": "A structured implementation process.",
    "process.text": "We approach AI implementation as an operational project, not a generic software experiment.",
    "process.step1Title": "Operational audit",
    "process.step1Text": "Review workflows, tools, data sources, and manual bottlenecks.",
    "process.step2Title": "Systems roadmap",
    "process.step2Text": "Define the highest-impact AI, automation, dashboard, and integration opportunities.",
    "process.step3Title": "Implementation",
    "process.step3Text": "Build the workflows, dashboards, CRM systems, automations, and integrations.",
    "process.step4Title": "Testing and training",
    "process.step4Text": "Validate the system with the team and provide usage guidance.",
    "process.step5Title": "Optimization",
    "process.step5Text": "Improve performance, reliability, and adoption after launch.",

    "cta.eyebrow": "Practical implementation",
    "cta.title": "AI systems built for measurable operational improvement.",
    "cta.button": "Discuss a project",

    "contact.eyebrow": "Contact",
    "contact.title": "Discuss an AI systems implementation project.",
    "contact.text": "Tell us what you want to automate, improve, or connect. We will review your request and reply within 24 hours with clear next steps.",
    "contact.nextTitle": "What happens next",
    "contact.next1": "We review your current workflow.",
    "contact.next2": "We identify relevant automation opportunities.",
    "contact.next3": "We respond with recommended next steps.",


    "contact.sendTitle": "What you can send us",
    "contact.send1": "A workflow you want to automate",
    "contact.send2": "A CRM or sales process you want to improve",
    "contact.send3": "A dashboard you want to build",
    "contact.send4": "Internal documents or reporting processes you want to systemize",

    "form.name": "Full name",
    "form.email": "Work email",
    "form.company": "Company name",
    "form.message": "What do you want to automate, improve, or connect?",
    "form.namePlaceholder": "Your name",
    "form.emailPlaceholder": "you@company.com",
    "form.companyPlaceholder": "Company name",
    "form.messagePlaceholder": "Describe the workflow, system, dashboard, CRM process, or AI implementation you want to discuss.",
    "form.submit": "Send request",
    "form.note": "Response time: within 24 hours.",

    "footer.text": "Corporate AI systems implementation, workflow automation, dashboards, and systems integration."
  },

  it: {
    "page.title": "NEXUM | Implementazione di sistemi AI aziendali",
    "page.description": "NEXUM aiuta le aziende a implementare sistemi AI, automazione dei workflow, ottimizzazione CRM, dashboard analitiche, integrazioni e assistenti AI interni per migliorare operazioni e visibilità aziendale.",
    "nav.problems": "Problemi",
    "nav.systems": "Sistemi",
    "nav.process": "Processo",
    "nav.contact": "Contatto",
    "nav.useCases": "Casi d’uso",
    "nav.audience": "Target",

    "hero.eyebrow": "Implementazione di sistemi AI aziendali",
    "hero.title": "Sistemi AI per automatizzare processi e migliorare la visibilità aziendale.",
    "hero.text": "NEXUM progetta e implementa workflow AI, dashboard, automazioni CRM e sistemi interni che riducono il lavoro manuale e migliorano l’esecuzione.",
    "hero.cta1": "Richiedi un piano di implementazione",
    "hero.cta2": "Vedi i casi d’uso",
    "hero.trust1": "Automazione dei workflow",
    "hero.trust2": "Ottimizzazione CRM",
    "hero.trust3": "Infrastruttura di reporting",
    "hero.proofLabel": "Aree principali di implementazione",
    "hero.proof1": "CRM e sistemi commerciali",
    "hero.proof2": "Dashboard direzionali",
    "hero.proof3": "Assistenti AI interni",
    "hero.proof4": "Integrazioni tra strumenti",

    "arch.headerLabel": "Architettura dei sistemi",
    "arch.headerStrong": "Modello di implementazione NEXUM",
    "arch.leftTitle": "Strumenti esistenti",
    "arch.crm": "CRM",
    "arch.email": "Email",
    "arch.documents": "Documenti",
    "arch.spreadsheets": "Fogli di calcolo",
    "arch.layer": "Livello di implementazione",
    "arch.layerSmall": "Sistemi AI · automazione · integrazione",
    "arch.rightTitle": "Sistemi aziendali",
    "arch.automation": "Automazione",
    "arch.reporting": "Reporting",
    "arch.leadManagement": "Gestione lead",
    "arch.aiAssistant": "Assistente AI interno",

    "intro.eyebrow": "Cosa fa NEXUM",
    "intro.title": "Da workflow frammentati a sistemi aziendali connessi.",
    "intro.text": "Aiutiamo le aziende a collegare i propri strumenti, automatizzare workflow ripetitivi, migliorare l’infrastruttura di reporting e creare sistemi AI pratici a supporto dell’operatività quotidiana.",


    "credibility.item1": "Automazione dei workflow",
    "credibility.item2": "Sistemi CRM",
    "credibility.item3": "Dashboard analitiche",
    "credibility.item4": "Assistenti AI interni",
    "credibility.item5": "Integrazioni tra strumenti",
    "credibility.item6": "Infrastruttura di reporting",

    "usecases.eyebrow": "Casi d’uso",
    "usecases.title": "Sistemi AI pratici per esigenze operative comuni.",
    "usecases.text": "NEXUM è pensata per aziende che vogliono migliorare, automatizzare o collegare processi aziendali specifici.",
    "usecases.card1Tag": "Operazioni commerciali",
    "usecases.card1Title": "Automazione acquisizione lead e follow-up",
    "usecases.card1Text": "Automatizziamo acquisizione lead, qualificazione, aggiornamenti CRM, promemoria e workflow di follow-up.",
    "usecases.card2Tag": "Visibilità manageriale",
    "usecases.card2Title": "Dashboard direzionale",
    "usecases.card2Text": "Centralizziamo metriche operative e commerciali in una dashboard chiara per decisioni più rapide.",
    "usecases.card3Tag": "Conoscenza interna",
    "usecases.card3Title": "Assistente AI per la conoscenza aziendale",
    "usecases.card3Text": "Diamo ai team accesso strutturato a documenti aziendali, procedure, FAQ e conoscenza interna.",
    "usecases.card4Tag": "Operations",
    "usecases.card4Title": "Automazione documenti e amministrazione",
    "usecases.card4Text": "Riduciamo attività ripetitive legate a documenti, generazione report e lavoro amministrativo manuale.",

    "dark.eyebrow": "Infrastruttura operativa",
    "dark.title": "Collega strumenti, workflow e dati in un unico sistema operativo.",
    "dark.text": "Aiutiamo le aziende a costruire l’infrastruttura necessaria per automatizzare processi, centralizzare il reporting e migliorare il processo decisionale tra i team.",

    "panel.header": "Pannello di controllo operativo",
    "panel.workflowStatus": "Stato dei workflow",
    "panel.leadRouting": "Routing dei lead",
    "panel.reportGeneration": "Generazione report",
    "panel.crmUpdate": "Aggiornamento CRM",
    "panel.active": "Attivo",
    "panel.monitored": "Monitorato",
    "panel.dataVisibility": "Visibilità dei dati",
    "panel.centralized": "Centralizzata",
    "panel.manualProcesses": "Processi manuali",
    "panel.reduced": "Ridotti",
    "panel.connectedSystems": "Sistemi connessi",
    "panel.dashboard": "Dashboard",


    "audience.eyebrow": "Con chi lavoriamo",
    "audience.title": "Per aziende che stanno crescendo più velocemente dei propri sistemi.",
    "audience.text": "NEXUM è pensata per aziende che utilizzano già strumenti come CRM, fogli di calcolo, dashboard, email o documenti interni, ma hanno bisogno che questi sistemi lavorino insieme in modo più efficace.",
    "audience.card1Title": "Aziende di servizi in crescita",
    "audience.card1Text": "Aziende che hanno bisogno di migliore gestione lead, automazione del follow-up e visibilità sul reporting.",
    "audience.card2Title": "E-commerce e brand consumer",
    "audience.card2Text": "Team che hanno bisogno di dashboard, workflow cliente, automazioni CRM e sistemi operativi.",
    "audience.card3Title": "Team operativi",
    "audience.card3Text": "Team che hanno bisogno di processi interni, documentazione, reporting e strumenti AI di supporto.",

    "problems.eyebrow": "Problemi che risolviamo",
    "problems.title": "Lacune operative che rallentano le aziende.",
    "problems.text": "Ci concentriamo sulle aree in cui sistemi migliori generano miglioramenti aziendali misurabili.",
    "problems.card1Title": "Workflow manuali",
    "problems.card1Text": "Le attività ripetitive rallentano il team e aumentano i costi operativi.",
    "problems.card2Title": "Strumenti disconnessi",
    "problems.card2Text": "I dati sono distribuiti tra CRM, fogli di calcolo, documenti, dashboard e inbox.",
    "problems.card3Title": "Visibilità limitata",
    "problems.card3Text": "Il management non ha una visione chiara di performance, colli di bottiglia e prossime azioni.",
    "problems.card4Title": "Follow-up incoerente",
    "problems.card4Text": "Lead e processi cliente non sono sempre tracciati, assegnati o seguiti in modo sistematico.",

    "systems.eyebrow": "Sistemi che realizziamo",
    "systems.title": "Sistemi AI, automazione e dati costruiti intorno all’esecuzione aziendale.",
    "systems.text": "Ogni sistema è progettato per risolvere un problema operativo specifico e integrarsi con gli strumenti che l’azienda utilizza già.",
    "systems.card1Title": "Automazione dei workflow",
    "systems.card1Text": "Automatizziamo attività operative ripetitive su reporting, documenti, approvazioni interne e processi cliente.",
    "systems.card2Title": "CRM e sistemi commerciali",
    "systems.card2Text": "Miglioriamo acquisizione lead, qualificazione, follow-up e visibilità della pipeline.",
    "systems.card3Title": "Dashboard analitiche",
    "systems.card3Text": "Centralizziamo le metriche chiave per aiutare il management a capire le performance e decidere più rapidamente.",
    "systems.card4Title": "Assistenti AI interni",
    "systems.card4Text": "Diamo ai team accesso strutturato a conoscenza aziendale, processi, documenti e risposte.",
    "systems.card5Title": "Automazione documenti e reporting",
    "systems.card5Text": "Riduciamo la gestione manuale dei documenti e standardizziamo i workflow di reporting ricorrenti.",
    "systems.card6Title": "Integrazioni tra strumenti",
    "systems.card6Text": "Colleghiamo i software esistenti affinché le informazioni si muovano in modo affidabile nell’azienda.",


    "example.eyebrow": "Esempio di implementazione",
    "example.title": "Come un processo lead frammentato diventa un sistema connesso.",
    "example.text": "Un esempio pratico di come NEXUM trasforma un problema operativo comune in un workflow strutturato abilitato dall’AI.",
    "example.problemLabel": "Problema",
    "example.problemTitle": "Gestione lead manuale e incoerente",
    "example.problemText": "I lead arrivano da form, email e canali social, ma qualificazione e follow-up dipendono da azioni manuali.",
    "example.systemLabel": "Sistema NEXUM",
    "example.systemTitle": "Workflow automatizzato per le operazioni lead",
    "example.system1": "Form di acquisizione lead",
    "example.system2": "Logica di qualificazione AI",
    "example.system3": "Aggiornamento CRM",
    "example.system4": "Sequenza di follow-up",
    "example.system5": "Dashboard stato lead",
    "example.outcomeLabel": "Risultato",
    "example.outcomeTitle": "Pipeline più pulita e maggiore visibilità",
    "example.outcomeText": "Il team risponde più velocemente, traccia ogni lead, riduce lavoro amministrativo e ottiene reporting più chiaro sull’attività della pipeline.",

    "process.eyebrow": "Modello di engagement",
    "process.title": "Un processo di implementazione strutturato.",
    "process.text": "Trattiamo l’implementazione AI come un progetto operativo, non come un esperimento software generico.",
    "process.step1Title": "Audit operativo",
    "process.step1Text": "Analisi di workflow, strumenti, fonti dati e colli di bottiglia manuali.",
    "process.step2Title": "Roadmap dei sistemi",
    "process.step2Text": "Definizione delle opportunità AI, automazione, dashboard e integrazione con il maggiore impatto.",
    "process.step3Title": "Implementazione",
    "process.step3Text": "Costruzione di workflow, dashboard, sistemi CRM, automazioni e integrazioni.",
    "process.step4Title": "Test e formazione",
    "process.step4Text": "Validazione del sistema con il team e supporto all’utilizzo.",
    "process.step5Title": "Ottimizzazione",
    "process.step5Text": "Miglioramento di performance, affidabilità e adozione dopo il lancio.",

    "cta.eyebrow": "Implementazione pratica",
    "cta.title": "Sistemi AI costruiti per un miglioramento operativo misurabile.",
    "cta.button": "Discuti un progetto",

    "contact.eyebrow": "Contatto",
    "contact.title": "Discuti un progetto di implementazione di sistemi AI.",
    "contact.text": "Raccontaci cosa vuoi automatizzare, migliorare o collegare. Analizzeremo la richiesta e risponderemo entro 24 ore con prossimi passi chiari.",
    "contact.nextTitle": "Cosa succede dopo",
    "contact.next1": "Analizziamo il workflow attuale.",
    "contact.next2": "Identifichiamo opportunità di automazione rilevanti.",
    "contact.next3": "Rispondiamo con i prossimi passi consigliati.",


    "contact.sendTitle": "Cosa puoi inviarci",
    "contact.send1": "Un workflow che vuoi automatizzare",
    "contact.send2": "Un processo CRM o commerciale che vuoi migliorare",
    "contact.send3": "Una dashboard che vuoi costruire",
    "contact.send4": "Documenti interni o processi di reporting che vuoi sistematizzare",

    "form.name": "Nome e cognome",
    "form.email": "Email aziendale",
    "form.company": "Nome azienda",
    "form.message": "Cosa vuoi automatizzare, migliorare o collegare?",
    "form.namePlaceholder": "Il tuo nome",
    "form.emailPlaceholder": "tu@azienda.com",
    "form.companyPlaceholder": "Nome azienda",
    "form.messagePlaceholder": "Descrivi il workflow, sistema, dashboard, processo CRM o implementazione AI di cui vuoi discutere.",
    "form.submit": "Invia richiesta",
    "form.note": "Tempo di risposta: entro 24 ore.",

    "footer.text": "Implementazione di sistemi AI aziendali, automazione dei workflow, dashboard e integrazione di sistemi."
  }
};

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.en;

  document.documentElement.lang = lang;
  document.title = dictionary["page.title"];

  const metaDescription = document.querySelector("[data-i18n-meta-description]");
  if (metaDescription) {
    metaDescription.setAttribute("content", dictionary["page.description"]);
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (dictionary[key]) {
      element.setAttribute("placeholder", dictionary[key]);
    }
  });

  document.querySelectorAll(".language-option").forEach((button) => {
    const isActive = button.getAttribute("data-lang") === lang;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("nexum-language", lang);
}

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.getAttribute("data-lang"));
  });
});

const savedLanguage = localStorage.getItem("nexum-language");
const browserLanguage = navigator.language && navigator.language.toLowerCase().startsWith("it") ? "it" : "en";
setLanguage(savedLanguage || browserLanguage);

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
