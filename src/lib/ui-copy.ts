import type { Locale } from './i18n';

// Interface labels shared across pages. Longer page content lives in i18n.ts.
export interface UiCopy {
  close: string;
  back: string;
  viewInLanguage: string;
  home: string;
  menu: string;
  navigation: string;
  legal: string;
  showProject: string;
  live: string;
  details: string;
  gallery: string;
  email: string;
  phone: string;
  response: string;
  select: string;
  sending: string;
  sentTitle: string;
  sentBody: string;
  sendAnother: string;
  error: string;
  stack: string;
  integrations: string;
  compliance: string;
  workflow: string;
  languages: string;
  data: string;
  cloud: string;
  mobile: string;
  design: string;
  analytics: string;
  demosTitle: string;
  demosIntro: string;
  viewDemo: string;
  /** Bar on top of every demo */
  demoNote: string;
  allDemos: string;
  hireUs: string;
  wcagGoal: string;
  /** Tech section, in the order of its tiles: speed, privacy, alerts, code, tests, growth */
  practices: { title: string; description: string }[];
  /** The two notifications drawn in the alerts tile */
  alerts: string[];
  /** What a project can grow into, drawn in the growth tile */
  modules: string[];
  /** Keyed by demo slug */
  demos: Record<string, { industry: string; tagline: string }>;
}

export const uiCopy: Record<Locale, UiCopy> = {
  "en": {
    "close": "Close",
    "back": "Back",
    "viewInLanguage": "View this page in English",
    "home": "Home",
    "menu": "Menu",
    "navigation": "Navigation",
    "legal": "Legal",
    "showProject": "Show project",
    "live": "Live",
    "details": "Details",
    "gallery": "Screenshots",
    "email": "Email",
    "phone": "Phone",
    "response": "We reply within 24 hours",
    "select": "Select an option",
    "sending": "Sending…",
    "sentTitle": "Message sent",
    "sentBody": "We will get back to you within 24 hours.",
    "sendAnother": "Send another message",
    "error": "Your message could not be sent. Try again, or write to alex@motogna.tech.",
    "stack": "Technology",
    "integrations": "Integrations",
    "compliance": "Compliance",
    "workflow": "Workflow",
    "languages": "Languages",
    "data": "Data",
    "cloud": "Cloud",
    "mobile": "Mobile",
    "design": "Design",
    "analytics": "Analytics",
    "demosTitle": "See what we can build.",
    "demosIntro": "Nine working sample sites we built, each for a different industry and in its own style. Click through them like a real website.",
    "viewDemo": "Open demo",
    "demoNote": "Sample site by MOTOGNA, not a real business",
    "allDemos": "All demos",
    "hireUs": "Get one like this",
    "wcagGoal": "WCAG 2.2 AA as our target",
    "practices": [
      {
        "title": "Opens right away.",
        "description": "Every photo is sent at the size of your screen. Nobody should have to wait for a page."
      },
      {
        "title": "Private stays private.",
        "description": "We encrypt the data and check every form before anything is saved."
      },
      {
        "title": "If something breaks, we get the alert.",
        "description": "So you don’t have to hear about it from a customer."
      },
      {
        "title": "Code someone else can read.",
        "description": "If you ever change teams, they won’t have to start over. These lines come from this very page."
      },
      {
        "title": "Tested before it goes live.",
        "description": "Every change goes through the same tests. If one fails, it doesn’t ship."
      },
      {
        "title": "Start with what you need.",
        "description": "Add the rest when the time comes, on the same foundation."
      }
    ],
    "alerts": ["The contact form is not responding","The contact form is working again"],
    "modules": ["Website","Languages","Bookings","Shop","App"],
    "demos": {
      "restaurant": {
        "industry": "Restaurant",
        "tagline": "A warm, editorial layout for a neighbourhood restaurant."
      },
      "fitness": {
        "industry": "Fitness",
        "tagline": "A bold, high-energy site for a training studio."
      },
      "services": {
        "industry": "Local services",
        "tagline": "A clear, trustworthy site for a local trade business."
      },
      "hotel": {
        "industry": "Hotel",
        "tagline": "A day in the mountains: scroll, and the sun rises, sets and the stars come out."
      },
      "club": {
        "industry": "Music and nightlife",
        "tagline": "The front page is a drum machine, and it really plays."
      },
      "architecture": {
        "industry": "Architecture",
        "tagline": "A house in 3D that you turn, open up and look inside."
      },
      "gelato": {
        "industry": "Ice cream parlour",
        "tagline": "Stack your own cone, and the page changes with every flavour."
      },
      "optics": {
        "industry": "Optician",
        "tagline": "The page is blurred and your cursor is the lens."
      },
      "florist": {
        "industry": "Florist",
        "tagline": "Tap the meadow, watch flowers grow and tie them into a bouquet."
      }
    }
  },
  "de": {
    "close": "Schließen",
    "back": "Zurück",
    "viewInLanguage": "Diese Seite auf Deutsch ansehen",
    "home": "Start",
    "menu": "Menü",
    "navigation": "Navigation",
    "legal": "Rechtliches",
    "showProject": "Projekt anzeigen",
    "live": "Live",
    "details": "Details",
    "gallery": "Screenshots",
    "email": "E-Mail",
    "phone": "Telefon",
    "response": "Antwort innerhalb von 24 Stunden",
    "select": "Bitte auswählen",
    "sending": "Wird gesendet…",
    "sentTitle": "Nachricht gesendet",
    "sentBody": "Wir melden uns innerhalb von 24 Stunden bei Ihnen.",
    "sendAnother": "Weitere Nachricht senden",
    "error": "Ihre Nachricht konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie an alex@motogna.tech.",
    "stack": "Technologie",
    "integrations": "Integrationen",
    "compliance": "Compliance",
    "workflow": "Workflow",
    "languages": "Sprachen",
    "data": "Daten",
    "cloud": "Cloud",
    "mobile": "Mobile",
    "design": "Design",
    "analytics": "Analytics",
    "demosTitle": "Sehen Sie, was wir bauen können.",
    "demosIntro": "Neun funktionierende Beispielseiten, die wir selbst gebaut haben, jede für eine andere Branche und mit eigenem Stil. Klicken Sie sich durch wie auf einer echten Website.",
    "viewDemo": "Demo ansehen",
    "demoNote": "Beispielseite von MOTOGNA, kein echter Betrieb",
    "allDemos": "Alle Demos",
    "hireUs": "So eine Website anfragen",
    "wcagGoal": "WCAG 2.2 AA als Ziel",
    "practices": [
      {
        "title": "Sofort da.",
        "description": "Jedes Foto kommt in der Größe Ihres Bildschirms an. Auf eine Seite sollte niemand warten müssen."
      },
      {
        "title": "Privates bleibt privat.",
        "description": "Wir verschlüsseln die Daten und prüfen jedes Formular, bevor etwas gespeichert wird."
      },
      {
        "title": "Fällt etwas aus, werden wir benachrichtigt.",
        "description": "Damit Sie es nicht von einem Kunden erfahren."
      },
      {
        "title": "Code, den auch andere lesen können.",
        "description": "Wenn Sie einmal das Team wechseln, muss niemand von vorn anfangen. Diese Zeilen stammen von genau dieser Seite."
      },
      {
        "title": "Getestet, bevor es live geht.",
        "description": "Jede Änderung durchläuft dieselben Tests. Schlägt einer fehl, geht sie nicht online."
      },
      {
        "title": "Fangen Sie mit dem Nötigen an.",
        "description": "Der Rest kommt dazu, wenn Sie ihn brauchen, auf derselben Grundlage."
      }
    ],
    "alerts": ["Das Kontaktformular antwortet nicht","Das Kontaktformular funktioniert wieder"],
    "modules": ["Website","Sprachen","Buchungen","Shop","App"],
    "demos": {
      "restaurant": {
        "industry": "Gastronomie",
        "tagline": "Ein warmes, redaktionelles Layout für ein Restaurant im Viertel."
      },
      "fitness": {
        "industry": "Fitness",
        "tagline": "Eine kräftige, energiegeladene Website für ein Trainingsstudio."
      },
      "services": {
        "industry": "Handwerk und Service",
        "tagline": "Eine klare, vertrauenswürdige Website für einen lokalen Handwerksbetrieb."
      },
      "hotel": {
        "industry": "Hotel",
        "tagline": "Ein Tag in den Bergen: Beim Scrollen geht die Sonne auf, unter, und die Sterne kommen."
      },
      "club": {
        "industry": "Musik und Nachtleben",
        "tagline": "Die Startseite ist eine Drum-Machine, die wirklich spielt."
      },
      "architecture": {
        "industry": "Architektur",
        "tagline": "Ein Haus in 3D zum Drehen, Öffnen und Hineinschauen."
      },
      "gelato": {
        "industry": "Eisdiele",
        "tagline": "Eis selbst stapeln, und mit jeder Sorte ändert sich die Seite."
      },
      "optics": {
        "industry": "Optiker",
        "tagline": "Die Seite ist unscharf, und Ihr Mauszeiger ist die Linse."
      },
      "florist": {
        "industry": "Floristik",
        "tagline": "Auf die Wiese tippen, Blumen wachsen lassen und zum Strauß binden."
      }
    }
  },
  "es": {
    "close": "Cerrar",
    "back": "Volver",
    "viewInLanguage": "Ver esta página en español",
    "home": "Inicio",
    "menu": "Menú",
    "navigation": "Navegación",
    "legal": "Legal",
    "showProject": "Mostrar proyecto",
    "live": "En línea",
    "details": "Detalles",
    "gallery": "Capturas",
    "email": "Correo",
    "phone": "Teléfono",
    "response": "Respondemos en 24 horas",
    "select": "Selecciona una opción",
    "sending": "Enviando…",
    "sentTitle": "Mensaje enviado",
    "sentBody": "Te responderemos en un plazo de 24 horas.",
    "sendAnother": "Enviar otro mensaje",
    "error": "No se ha podido enviar tu mensaje. Inténtalo de nuevo o escribe a alex@motogna.tech.",
    "stack": "Tecnología",
    "integrations": "Integraciones",
    "compliance": "Cumplimiento",
    "workflow": "Flujo de trabajo",
    "languages": "Lenguajes",
    "data": "Datos",
    "cloud": "Nube",
    "mobile": "Móvil",
    "design": "Diseño",
    "analytics": "Analítica",
    "demosTitle": "Mira lo que podemos construir.",
    "demosIntro": "Nueve sitios de ejemplo que funcionan, hechos por nosotros, cada uno para un sector distinto y con su propio estilo. Navégalos como una web real.",
    "viewDemo": "Abrir demo",
    "demoNote": "Web de ejemplo de MOTOGNA, no es un negocio real",
    "allDemos": "Todas las demos",
    "hireUs": "Quiero una así",
    "wcagGoal": "WCAG 2.2 AA como objetivo",
    "practices": [
      {
        "title": "Abre al momento.",
        "description": "Cada foto llega al tamaño de tu pantalla. Nadie debería esperar para ver una página."
      },
      {
        "title": "Lo privado se queda privado.",
        "description": "Ciframos los datos y revisamos cada formulario antes de guardar nada."
      },
      {
        "title": "Si algo falla, nos llega el aviso.",
        "description": "Para que no tengas que enterarte por un cliente."
      },
      {
        "title": "Código que otro puede leer.",
        "description": "Si un día cambias de equipo, nadie tendrá que empezar de cero. Estas líneas son de esta misma página."
      },
      {
        "title": "Probado antes de publicarse.",
        "description": "Cada cambio pasa las mismas pruebas. Si una falla, no sale."
      },
      {
        "title": "Empieza con lo que necesitas.",
        "description": "Lo demás se añade cuando toque, sobre la misma base."
      }
    ],
    "alerts": ["El formulario de contacto no responde","El formulario de contacto vuelve a funcionar"],
    "modules": ["Web","Idiomas","Reservas","Tienda","App"],
    "demos": {
      "restaurant": {
        "industry": "Restauración",
        "tagline": "Un diseño cálido y editorial para un restaurante de barrio."
      },
      "fitness": {
        "industry": "Fitness",
        "tagline": "Una web potente y con energía para un centro de entrenamiento."
      },
      "services": {
        "industry": "Servicios locales",
        "tagline": "Una web clara y de confianza para una empresa local de instalaciones."
      },
      "hotel": {
        "industry": "Hotel",
        "tagline": "Un día en la montaña: al bajar por la página sale el sol, se pone y llegan las estrellas."
      },
      "club": {
        "industry": "Música y ocio nocturno",
        "tagline": "La portada es una caja de ritmos que suena de verdad."
      },
      "architecture": {
        "industry": "Arquitectura",
        "tagline": "Una casa en 3D para girarla, abrirla y mirar dentro."
      },
      "gelato": {
        "industry": "Heladería",
        "tagline": "Monta tu helado bola a bola y la página cambia con cada sabor."
      },
      "optics": {
        "industry": "Óptica",
        "tagline": "La página se ve borrosa y tu cursor es la lente."
      },
      "florist": {
        "industry": "Floristería",
        "tagline": "Toca el prado, haz crecer flores y átalas en un ramo."
      }
    }
  },
  "it": {
    "close": "Chiudi",
    "back": "Indietro",
    "viewInLanguage": "Vedi questa pagina in italiano",
    "home": "Home",
    "menu": "Menu",
    "navigation": "Navigazione",
    "legal": "Note legali",
    "showProject": "Mostra progetto",
    "live": "Online",
    "details": "Dettagli",
    "gallery": "Schermate",
    "email": "Email",
    "phone": "Telefono",
    "response": "Rispondiamo entro 24 ore",
    "select": "Seleziona un’opzione",
    "sending": "Invio in corso…",
    "sentTitle": "Messaggio inviato",
    "sentBody": "Ti risponderemo entro 24 ore.",
    "sendAnother": "Invia un altro messaggio",
    "error": "Non è stato possibile inviare il messaggio. Riprova o scrivi a alex@motogna.tech.",
    "stack": "Tecnologia",
    "integrations": "Integrazioni",
    "compliance": "Conformità",
    "workflow": "Flusso di lavoro",
    "languages": "Linguaggi",
    "data": "Dati",
    "cloud": "Cloud",
    "mobile": "Mobile",
    "design": "Design",
    "analytics": "Analisi",
    "demosTitle": "Guarda cosa possiamo realizzare.",
    "demosIntro": "Nove siti di esempio funzionanti, creati da noi, ognuno per un settore diverso e con il proprio stile. Navigali come un vero sito.",
    "viewDemo": "Apri demo",
    "demoNote": "Sito di esempio di MOTOGNA, non è un’attività reale",
    "allDemos": "Tutte le demo",
    "hireUs": "Ne voglio uno così",
    "wcagGoal": "WCAG 2.2 AA come obiettivo",
    "practices": [
      {
        "title": "Si apre subito.",
        "description": "Ogni foto arriva nella misura del tuo schermo. Nessuno dovrebbe aspettare per vedere una pagina."
      },
      {
        "title": "Ciò che è privato resta privato.",
        "description": "Cifriamo i dati e controlliamo ogni modulo prima di salvare qualsiasi cosa."
      },
      {
        "title": "Se qualcosa si rompe, l’avviso arriva a noi.",
        "description": "Così non devi scoprirlo da un cliente."
      },
      {
        "title": "Codice che altri possono leggere.",
        "description": "Se un giorno cambi team, nessuno dovrà ripartire da zero. Queste righe vengono da questa stessa pagina."
      },
      {
        "title": "Testato prima di andare online.",
        "description": "Ogni modifica passa gli stessi test. Se uno fallisce, non si pubblica."
      },
      {
        "title": "Parti da ciò che ti serve.",
        "description": "Il resto si aggiunge quando serve, sulla stessa base."
      }
    ],
    "alerts": ["Il modulo di contatto non risponde","Il modulo di contatto funziona di nuovo"],
    "modules": ["Sito","Lingue","Prenotazioni","Negozio","App"],
    "demos": {
      "restaurant": {
        "industry": "Ristorazione",
        "tagline": "Un layout caldo ed editoriale per un ristorante di quartiere."
      },
      "fitness": {
        "industry": "Fitness",
        "tagline": "Un sito deciso e pieno di energia per uno studio di allenamento."
      },
      "services": {
        "industry": "Servizi locali",
        "tagline": "Un sito chiaro e affidabile per un’impresa artigiana locale."
      },
      "hotel": {
        "industry": "Hotel",
        "tagline": "Un giorno in montagna: scorrendo la pagina il sole sorge, tramonta e arrivano le stelle."
      },
      "club": {
        "industry": "Musica e vita notturna",
        "tagline": "La home è una drum machine che suona davvero."
      },
      "architecture": {
        "industry": "Architettura",
        "tagline": "Una casa in 3D da girare, aprire e guardare dentro."
      },
      "gelato": {
        "industry": "Gelateria",
        "tagline": "Componi il tuo cono e la pagina cambia a ogni gusto."
      },
      "optics": {
        "industry": "Ottico",
        "tagline": "La pagina è sfocata e il tuo cursore è la lente."
      },
      "florist": {
        "industry": "Fiorista",
        "tagline": "Tocca il prato, fai crescere i fiori e legali in un mazzo."
      }
    }
  },
  "ro": {
    "close": "Închide",
    "back": "Înapoi",
    "viewInLanguage": "Vezi această pagină în română",
    "home": "Acasă",
    "menu": "Meniu",
    "navigation": "Navigare",
    "legal": "Legal",
    "showProject": "Arată proiectul",
    "live": "Online",
    "details": "Detalii",
    "gallery": "Capturi",
    "email": "Email",
    "phone": "Telefon",
    "response": "Răspundem în 24 de ore",
    "select": "Alege o opțiune",
    "sending": "Se trimite…",
    "sentTitle": "Mesaj trimis",
    "sentBody": "Îți răspundem în 24 de ore.",
    "sendAnother": "Trimite alt mesaj",
    "error": "Mesajul nu a putut fi trimis. Încearcă din nou sau scrie la alex@motogna.tech.",
    "stack": "Tehnologie",
    "integrations": "Integrări",
    "compliance": "Conformitate",
    "workflow": "Flux de lucru",
    "languages": "Limbaje",
    "data": "Date",
    "cloud": "Cloud",
    "mobile": "Mobil",
    "design": "Design",
    "analytics": "Analiză",
    "demosTitle": "Vezi ce putem construi.",
    "demosIntro": "Nouă site-uri demonstrative funcționale, făcute de noi, fiecare pentru alt domeniu și cu stil propriu. Navighează prin ele ca pe un site real.",
    "viewDemo": "Deschide demo",
    "demoNote": "Site demonstrativ MOTOGNA, nu este o firmă reală",
    "allDemos": "Toate demo-urile",
    "hireUs": "Vreau unul la fel",
    "wcagGoal": "WCAG 2.2 AA ca obiectiv",
    "practices": [
      {
        "title": "Se deschide imediat.",
        "description": "Fiecare fotografie vine la dimensiunea ecranului tău. Nimeni n-ar trebui să aștepte ca să vadă o pagină."
      },
      {
        "title": "Ce e privat rămâne privat.",
        "description": "Criptăm datele și verificăm fiecare formular înainte să salvăm ceva."
      },
      {
        "title": "Dacă pică ceva, alerta ajunge la noi.",
        "description": "Ca să nu afli de la un client."
      },
      {
        "title": "Cod pe care îl poate citi și altcineva.",
        "description": "Dacă schimbi vreodată echipa, nimeni nu o ia de la zero. Rândurile acestea sunt chiar din această pagină."
      },
      {
        "title": "Testat înainte de publicare.",
        "description": "Fiecare modificare trece prin aceleași teste. Dacă unul pică, nu se publică."
      },
      {
        "title": "Începe cu ce ai nevoie.",
        "description": "Restul se adaugă la momentul potrivit, pe aceeași bază."
      }
    ],
    "alerts": ["Formularul de contact nu răspunde","Formularul de contact funcționează din nou"],
    "modules": ["Site","Limbi","Rezervări","Magazin","App"],
    "demos": {
      "restaurant": {
        "industry": "Restaurant",
        "tagline": "Un design cald, editorial, pentru un restaurant de cartier."
      },
      "fitness": {
        "industry": "Fitness",
        "tagline": "Un site puternic, plin de energie, pentru un studio de antrenament."
      },
      "services": {
        "industry": "Servicii locale",
        "tagline": "Un site clar, de încredere, pentru o firmă locală de instalații."
      },
      "hotel": {
        "industry": "Hotel",
        "tagline": "O zi la munte: derulezi, soarele răsare, apune și apar stelele."
      },
      "club": {
        "industry": "Muzică și viață de noapte",
        "tagline": "Prima pagină este o mașină de ritmuri care chiar cântă."
      },
      "architecture": {
        "industry": "Arhitectură",
        "tagline": "O casă în 3D pe care o rotești, o deschizi și privești înăuntru."
      },
      "gelato": {
        "industry": "Gelaterie",
        "tagline": "Îți faci înghețata cupă cu cupă, iar pagina se schimbă cu fiecare aromă."
      },
      "optics": {
        "industry": "Optică",
        "tagline": "Pagina este neclară, iar cursorul tău este lentila."
      },
      "florist": {
        "industry": "Florărie",
        "tagline": "Atingi pajiștea, crești flori și le legi într-un buchet."
      }
    }
  }
};
