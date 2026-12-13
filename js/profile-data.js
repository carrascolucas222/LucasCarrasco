/**
 * LUCAS CARRASCO — Actor Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update Lucas's biography, physical specs, credits,
 * training, representation, social profiles, videobook scenes, and gallery.
 * Supports Catalan (ca), Spanish (es), and English (en) seamlessly.
 */

window.ACTOR_DATA = {
  meta: {
    name: "Lucas Carrasco",
    firstName: "Lucas",
    lastName: "Carrasco",
    birthDate: "2002-12-22", // DD/MM/YYYY: 22/12/2002 — age computed dynamically
    defaultLang: "es",
    email: "carrasco.lucas222@gmail.com",
    phone: "+34 600 000 000",           // Replace with Lucas's or agent's phone
    location: {
      ca: "Barcelona · Disponibilitat nacional i internacional",
      es: "Barcelona · Disponibilidad nacional e internacional",
      en: "Barcelona, Spain · Available internationally"
    },
    socials: {
      instagram: "https://www.instagram.com/lucas_carrasco78/",
      youtube: "https://www.youtube.com/@LucasCarrasco-Actor"
    }
  },

  i18n: {
    ca: {
      pageTitle: "Lucas Carrasco — Actor",
      nav: {
        home: "Inici",
        videobook: "Videobook",
        scenes: "Escenes",
        book: "Book",
        profile: "Perfil",
        credits: "Currículum",
        contact: "Contacte",
        watchReel: "Veure Reel"
      },
      pager: {
        prevLabel: "ANTERIOR",
        nextLabel: "SEGÜENT"
      },
      hero: {
        eyebrow: "ACTOR",
        tagline: "Presència continguda, veritat escènica i pols cinematogràfic. Nou talent resident a Barcelona disponible per a cinema, sèries i teatre.",
        ctaPrimary: "Veure Videobook",
        ctaSecondary: "Veure book",
        slidePrev: "Foto anterior",
        slideNext: "Foto següent",
        pauseSlides: "Pausar fotos",
        playSlides: "Reanudar fotos",
        metaDisciplineLabel: "DISCIPLINES",
        metaDisciplineValue: "Cinema · Teatre · Sèries",
        metaLanguagesLabel: "IDIOMES",
        metaLanguagesValue: "Català · Castellà · Anglès",
        metaResidenceLabel: "RESIDÈNCIA",
        metaResidenceValue: "Barcelona · Internacional",
        indexHeading: "SECCIONS DEL PORTFOLIO"
      },
      videobook: {
        index: "01 / VIDEOBOOK",
        title: "Videobook",
        subtitle: "Una selecció destacada del treball interpretatiu de Lucas.",
        featuredTag: "VIDEOBOOK ACTORAL",
        featuredTitle: "Videobook · Lucas Carrasco",
        formatValue: "YouTube · 16:9",
        openCinema: "Pantalla completa"
      },
      scenes: {
        index: "02 / ESCENES",
        title: "Cinema i teatre",
        subtitle: "Escenes individuals del treball de Lucas, ordenades per gènere.",
        filters: { all: "Totes", film: "Cinema", theater: "Teatre" },
        empty: "Encara no hi ha escenes de teatre publicades.",
        play: "Reproduir escena"
      },
      book: {
        index: "03 / BOOK FOTOGRÀFIC",
        title: "Book",
        viewAction: "Ampliar",
        downloadPhoto: "Descarregar foto HD",
        tabs: { photos: "Book", collage: "Collage" },
        collageTitle: "Col·lecció de records",
        collageDescription: "Moments compartits a escena, amb companys i equip de treball."
      },
      profile: {
        index: "04 / PERFIL ARTÍSTIC",
        title: "Biografia",
        quote: "«Buscar la veritat en el silenci, abans que arribi la primera paraula.»",
        sportsTitle: "ESPORTS",
        sports: ["Esgrima escènica · Nivell bàsic", "Futbol · Bon nivell", "Voleibol · Bon nivell"],
        bioParagraphs: [
          "Soc un actor emergent establert a Barcelona, format en interpretació per a teatre i càmera. Vaig començar la meva formació cursant un programa d'interpretació davant de càmera durant la meva estada a Vancouver, Canadà. Decidit a dedicar-me a la interpretació, vaig continuar la meva formació professional i em vaig graduar a Plató de Cinema, a Barcelona.",
          "En aquesta etapa inicial de la meva carrera busco trobar el meu camí cap al que més m'agrada: explicar històries.",
          "Soc una persona molt ambiciosa, creativa i treballadora. Estic disposat a participar en tota mena de projectes que em permetin gaudir i sentir-me realitzat."
        ],
        specsTitle: "IDIOMES & DISPONIBILITAT",
        skillsTitle: "HABILITATS & REGISTRES",
        ageLabel: "Edat",
        ageSuffix: "anys",
        specs: [
          { label: "Idiomes", value: "Català (Natiu) · Castellà (Natiu) · Anglès (Avançat)" },
          { label: "Residència", value: "Barcelona · Disponibilitat nacional i internacional" }
        ],
        skills: [
          "Interpretació davant de càmera",
          "Teatre contemporani",
          "Teatre clàssic",
          "Drama naturalista",
          "Expressió corporal",
          "Veu i dicció",
          "Improvisació escènica",
          "Combat escènic bàsic"
        ]
      },
      credits: {
        index: "05 / CURRÍCULUM",
        title: "Currículum artístic",
        subtitle: "Experiència en cinema i teatre, amb la formació artística de Lucas.",
        downloadsLabel: "Descarrega el currículum",
        downloadCa: "Català · PDF",
        downloadEs: "Castellà · PDF",
        downloadEn: "Anglès · PDF",
        filters: {
          all: "Tot",
          film: "Cinema & Audiovisual",
          theater: "Teatre",
          training: "Formació"
        },
        colYear: "ANY",
        colProject: "PROJECTE / FORMACIÓ",
        colRole: "REPARTIMENT / ROL",
        colDirector: "DIRECCIÓ / CENTRE",
        colCategory: "ÀMBIT",
        watchBadge: "▶ VEURE ESCENA"
      },
      contact: {
        index: "06 / CONTACTE",
        title: "Contacte",
        subtitle: "Disponible a Barcelona i a escala internacional per a proves de càsting, self-tapes en 24–48 h, cinema independent, ficció i teatre.",
        directTitle: "Contacte directe",
        copyEmail: "Copiar email",
        sendEmail: "Enviar email",
        copiedEmail: "Email copiat",
        repTitle: "Representació",
        repStatus: "Contractació directa · Obert a representació",
        repNote: "Actualment gestionant proves i contractacions de manera directa. Si representes una agència o direcció de càsting, sol·licita el dossier complet.",
        industryTitle: "Material & Enllaços",
        downloadCv: "Veure currículums",
        dossierBtn: "Descarregar / Imprimir Fitxa CV",
        formTitle: "Sol·licitud de càsting o contacte",
        fieldName: "Nom / Productora",
        fieldNamePh: "Ex. Direcció de Càsting / Productora",
        fieldEmail: "Correu electrònic",
        fieldEmailPh: "nom@productora.com",
        fieldType: "Tipus de projecte",
        fieldTypes: [
          "Llargmetratge / Cinema",
          "Curtmetratge",
          "Sèrie / Televisió",
          "Teatre / Escena",
          "Representació / Agència",
          "Altres"
        ],
        fieldMessage: "Detalls del projecte o convocatòria",
        fieldMessagePh: "Dates estimades, personatge, ciutat o sol·licitud de self-tape...",
        submitBtn: "Preparar correu de contacte",
        formSuccess: "S'ha preparat el missatge. També pots escriure directament a",
        formWarn: "Si us plau, completa el nom, el correu i els detalls del projecte.",
        draftReady: "Esborrany de correu preparat"
      },
      footer: {
        rights: "Tots els drets reservats."
      }
    },

    es: {
      pageTitle: "Lucas Carrasco — Actor",
      nav: {
        home: "Inicio",
        videobook: "Videobook",
        scenes: "Escenas",
        book: "Book",
        profile: "Perfil",
        credits: "Currículum",
        contact: "Contacto",
        watchReel: "Ver Reel"
      },
      pager: {
        prevLabel: "ANTERIOR",
        nextLabel: "SIGUIENTE"
      },
      hero: {
        eyebrow: "ACTOR",
        tagline: "Presencia contenida, verdad escénica y pulso cinematográfico. Nuevo talento afincado en Barcelona disponible para largometrajes, series y teatro.",
        ctaPrimary: "Ver Videobook",
        ctaSecondary: "Ver book",
        slidePrev: "Foto anterior",
        slideNext: "Foto siguiente",
        pauseSlides: "Pausar fotos",
        playSlides: "Reanudar fotos",
        metaDisciplineLabel: "DISCIPLINAS",
        metaDisciplineValue: "Cine · Teatro · Series",
        metaLanguagesLabel: "IDIOMAS",
        metaLanguagesValue: "Catalán · Español · Inglés",
        metaResidenceLabel: "RESIDENCIA",
        metaResidenceValue: "Barcelona · Internacional",
        indexHeading: "SECCIONES DEL PORTFOLIO"
      },
      videobook: {
        index: "01 / VIDEOBOOK",
        title: "Videobook",
        subtitle: "Una selección destacada del trabajo interpretativo de Lucas.",
        featuredTag: "VIDEOBOOK ACTORAL",
        featuredTitle: "Videobook · Lucas Carrasco",
        formatValue: "YouTube · 16:9",
        openCinema: "Pantalla completa"
      },
      scenes: {
        index: "02 / ESCENAS",
        title: "Cine y teatro",
        subtitle: "Escenas individuales del trabajo de Lucas, organizadas por género.",
        filters: { all: "Todas", film: "Cine", theater: "Teatro" },
        empty: "Todavía no hay escenas de teatro publicadas.",
        play: "Reproducir escena"
      },
      book: {
        index: "03 / BOOK FOTOGRÁFICO",
        title: "Book",
        viewAction: "Ampliar",
        downloadPhoto: "Descargar foto HD",
        tabs: { photos: "Book", collage: "Collage" },
        collageTitle: "Colección de recuerdos",
        collageDescription: "Momentos compartidos en escena, con compañeros y equipo de trabajo."
      },
      profile: {
        index: "04 / PERFIL ARTÍSTICO",
        title: "Biografía",
        quote: "«Buscar la verdad en el silencio, antes de que llegue la primera palabra.»",
        sportsTitle: "DEPORTES",
        sports: ["Esgrima escénica · Nivel básico", "Fútbol · Buen nivel", "Voleibol · Buen nivel"],
        bioParagraphs: [
          "Soy un actor emergente afincado en Barcelona, formado en interpretación para teatro y cámara. Empecé mi formación cursando un programa de interpretación ante cámara durante mi estancia en Vancouver, Canadá. Decidido a dedicarme a la interpretación continué mi formación profesional y me gradué de Plató de Cinema, en Barcelona.",
          "En esta etapa inicial de mi carrera busco encontrar mi camino hacia lo que más me gusta: Contar historias.",
          "Soy alguien muy ambicioso, creativo y trabajador. Dispuesto para participar en todo tipo de proyectos con los que disfrutar y sentirme realizado."
        ],
        specsTitle: "IDIOMAS & DISPONIBILIDAD",
        skillsTitle: "HABILIDADES & REGISTROS",
        ageLabel: "Edad",
        ageSuffix: "años",
        specs: [
          { label: "Idiomas", value: "Catalán (Nativo) · Español (Nativo) · Inglés (Avanzado)" },
          { label: "Residencia", value: "Barcelona · Disponibilidad nacional e internacional" }
        ],
        skills: [
          "Interpretación ante cámara",
          "Teatro contemporáneo",
          "Teatro clásico",
          "Drama naturalista",
          "Expresión corporal",
          "Voz y dicción",
          "Improvisación escénica",
          "Combate escénico básico"
        ]
      },
      credits: {
        index: "05 / CURRÍCULUM",
        title: "Currículum artístico",
        subtitle: "Experiencia en cine y teatro, junto con la formación artística de Lucas.",
        downloadsLabel: "Descarga el currículum",
        downloadCa: "Catalán · PDF",
        downloadEs: "Castellano · PDF",
        downloadEn: "Inglés · PDF",
        filters: {
          all: "Todo",
          film: "Cine & Audiovisual",
          theater: "Teatro",
          training: "Formación"
        },
        colYear: "AÑO",
        colProject: "PROYECTO / FORMACIÓN",
        colRole: "REPARTO / ROL",
        colDirector: "DIRECCIÓN / CENTRO",
        colCategory: "ÁMBITO",
        watchBadge: "▶ VER ESCENA"
      },
      contact: {
        index: "06 / CONTACTO",
        title: "Contacto",
        subtitle: "Disponible en Barcelona y a nivel internacional para pruebas de casting, self-tapes en 24–48 h, cine independiente, ficción y teatro.",
        directTitle: "Contacto directo",
        copyEmail: "Copiar email",
        sendEmail: "Enviar email",
        copiedEmail: "Email copiado",
        repTitle: "Representación",
        repStatus: "Contratación directa · Abierto a representación",
        repNote: "Actualmente gestionando pruebas y contrataciones de forma directa. Si representas una agencia o dirección de casting, solicita el dossier completo.",
        industryTitle: "Material & Enlaces",
        downloadCv: "Ver currículums",
        dossierBtn: "Descargar / Imprimir Ficha CV",
        formTitle: "Solicitud de casting o contacto",
        fieldName: "Nombre / Productora",
        fieldNamePh: "Ej. Dirección de Casting / Productora",
        fieldEmail: "Correo electrónico",
        fieldEmailPh: "nombre@productora.com",
        fieldType: "Tipo de proyecto",
        fieldTypes: [
          "Largometraje / Cine",
          "Cortometraje",
          "Serie / Televisión",
          "Teatro / Escena",
          "Representación / Agencia",
          "Otro"
        ],
        fieldMessage: "Detalles del proyecto o convocatoria",
        fieldMessagePh: "Fechas estimadas, personaje, ciudad o solicitud de self-tape...",
        submitBtn: "Preparar correo de contacto",
        formSuccess: "Se ha preparado el mensaje. También puedes escribir directamente a",
        formWarn: "Por favor, completa nombre, correo y detalles del proyecto.",
        draftReady: "Borrador de correo listo"
      },
      footer: {
        rights: "Todos los derechos reservados."
      }
    },

    en: {
      pageTitle: "Lucas Carrasco — Actor",
      nav: {
        home: "Home",
        videobook: "Showreel",
        scenes: "Scenes",
        book: "Lookbook",
        profile: "Profile",
        credits: "Résumé",
        contact: "Contact",
        watchReel: "Watch Reel"
      },
      pager: {
        prevLabel: "PREVIOUS",
        nextLabel: "NEXT"
      },
      hero: {
        eyebrow: "ACTOR",
        tagline: "Restrained presence, stage truth, and cinematic instinct. Barcelona-based emerging talent available for feature film, television, and theater.",
        ctaPrimary: "Watch Showreel",
        ctaSecondary: "View book",
        slidePrev: "Previous photo",
        slideNext: "Next photo",
        pauseSlides: "Pause photos",
        playSlides: "Play photos",
        metaDisciplineLabel: "DISCIPLINES",
        metaDisciplineValue: "Film · Theater · Series",
        metaLanguagesLabel: "LANGUAGES",
        metaLanguagesValue: "Catalan · Spanish · English",
        metaResidenceLabel: "BASE",
        metaResidenceValue: "Barcelona · International",
        indexHeading: "PORTFOLIO SECTIONS"
      },
      videobook: {
        index: "01 / SHOWREEL",
        title: "Acting Showreel",
        subtitle: "A featured selection of Lucas's work on screen and stage.",
        featuredTag: "ACTING SHOWREEL",
        featuredTitle: "Acting Showreel · Lucas Carrasco",
        formatValue: "YouTube · 16:9",
        openCinema: "Full screen"
      },
      scenes: {
        index: "02 / SCENES",
        title: "Film & theater",
        subtitle: "Individual scenes from Lucas's work, organized by genre.",
        filters: { all: "All", film: "Film", theater: "Theater" },
        empty: "There are no theater scenes published yet.",
        play: "Play scene"
      },
      book: {
        index: "03 / PHOTOGRAPHY BOOK",
        title: "Book",
        viewAction: "Inspect",
        downloadPhoto: "Download HD Photo",
        tabs: { photos: "Book", collage: "Collage" },
        collageTitle: "A collection of memories",
        collageDescription: "Moments on stage shared with fellow performers and the crew."
      },
      profile: {
        index: "04 / ACTOR PROFILE",
        title: "Biography",
        quote: "“Finding truth in the silence, before the first line is even spoken.”",
        sportsTitle: "SPORTS",
        sports: ["Stage fencing · Basic level", "Football · Good level", "Volleyball · Good level"],
        bioParagraphs: [
          "I am an emerging actor based in Barcelona, trained in acting for theater and camera. I began my training with an on-camera acting program during my stay in Vancouver, Canada. Determined to pursue acting, I continued my professional training and graduated from Plató de Cinema in Barcelona.",
          "At this early stage in my career, I am looking to find my path toward what I love most: telling stories.",
          "I am ambitious, creative, and hardworking, and open to taking part in all kinds of projects that I can enjoy and find fulfilling."
        ],
        specsTitle: "LANGUAGES & AVAILABILITY",
        skillsTitle: "SKILLS & RANGE",
        ageLabel: "Age",
        ageSuffix: "years old",
        specs: [
          { label: "Languages", value: "Catalan (Native) · Spanish (Native) · English (Advanced)" },
          { label: "Residence", value: "Barcelona · National & International travel" }
        ],
        skills: [
          "Screen Acting",
          "Contemporary Theater",
          "Classical Stage",
          "Naturalistic Drama",
          "Physical Expression",
          "Voice & Diction",
          "Improvisation",
          "Stage Movement"
        ]
      },
      credits: {
        index: "05 / ACTING RÉSUMÉ",
        title: "Experience & Training",
        subtitle: "Film and theater experience, alongside Lucas's acting training.",
        downloadsLabel: "Download résumé",
        downloadCa: "Catalan · PDF",
        downloadEs: "Spanish · PDF",
        downloadEn: "English · PDF",
        filters: {
          all: "All",
          film: "Film & Screen",
          theater: "Theater",
          training: "Training"
        },
        colYear: "YEAR",
        colProject: "PROJECT / TRAINING",
        colRole: "CAST / ROLE",
        colDirector: "DIRECTOR / SCHOOL",
        colCategory: "FIELD",
        watchBadge: "▶ WATCH SCENE"
      },
      contact: {
        index: "06 / CONTACT",
        title: "Contact",
        subtitle: "Based in Barcelona and available internationally for casting calls, 24–48h self-tapes, independent cinema, television drama, and theater.",
        directTitle: "Direct Contact",
        copyEmail: "Copy email",
        sendEmail: "Send email",
        copiedEmail: "Email copied",
        repTitle: "Representation",
        repStatus: "Direct booking · Open to representation",
        repNote: "Currently managing casting inquiries directly. Talent agents and casting directors are welcome to request the full press kit or schedule a meeting.",
        industryTitle: "Materials & Profiles",
        downloadCv: "View résumés",
        dossierBtn: "Download / Print CV Sheet",
        formTitle: "Casting or Representation Inquiry",
        fieldName: "Name / Production Company",
        fieldNamePh: "e.g. Casting Director / Studio",
        fieldEmail: "Email address",
        fieldEmailPh: "name@production.com",
        fieldType: "Project Type",
        fieldTypes: [
          "Feature Film",
          "Short Film",
          "Television / Series",
          "Theater / Stage",
          "Representation / Agency",
          "Other"
        ],
        fieldMessage: "Project details or audition brief",
        fieldMessagePh: "Estimated dates, character brief, location, or self-tape request...",
        submitBtn: "Compose Inquiry Email",
        formSuccess: "Email draft ready. You can also reach Lucas directly at",
        formWarn: "Please complete your name, email, and project details.",
        draftReady: "Email draft ready"
      },
      footer: {
        rights: "All rights reserved."
      }
    }
  },

  featuredVideo: {
    youtubeId: "L7ihBFGzTfM"
  },

  scenes: [
    {
      id: "najwa-y-lucas",
      number: "01",
      type: "film",
      youtubeId: "NEjjSbhPIzo",
      title: { ca: "EL SARTENAZO", es: "EL SARTENAZO", en: "EL SARTENAZO" },
      category: { ca: "Cinema", es: "Cine", en: "Film" }
    },
    {
      id: "escena-cine-02",
      number: "02",
      type: "film",
      youtubeId: "QipNXvaawlQ",
      title: { ca: "JUEGUITOS", es: "JUEGUITOS", en: "JUEGUITOS" },
      category: { ca: "Cinema", es: "Cine", en: "Film" }
    },
    {
      id: "escena-cine-03",
      number: "03",
      type: "film",
      youtubeId: "wyPOl2sacQA",
      title: { ca: "LA LECHE", es: "LA LECHE", en: "LA LECHE" },
      category: { ca: "Cinema", es: "Cine", en: "Film" }
    },
    {
      id: "escena-cine-04",
      number: "04",
      type: "film",
      youtubeId: "wZMAn1WBTPs",
      title: { ca: "DECIDÍ NO IR", es: "DECIDÍ NO IR", en: "DECIDÍ NO IR" },
      category: { ca: "Cinema", es: "Cine", en: "Film" }
    },
    {
      id: "escena-cine-05",
      number: "05",
      type: "film",
      youtubeId: "g8hDXwHl4xQ",
      title: { ca: "¿JUGAMOS AL TENIS?", es: "¿JUGAMOS AL TENIS?", en: "¿JUGAMOS AL TENIS?" },
      category: { ca: "Cinema", es: "Cine", en: "Film" }
    },
    {
      id: "monoleg-cine",
      number: "06",
      type: "film",
      youtubeId: "miwvg683dUI",
      title: { ca: "CÁLLATE - monólogo", es: "CÁLLATE - monólogo", en: "CÁLLATE - monólogo" },
      category: { ca: "Monòleg · Cinema", es: "Monólogo · Cine", en: "Monologue · Film" }
    }
  ],

  photos: [
    "_DSC6302.jpg", "_DSC6352.jpg", "_DSC6758.jpg", "_DSC6673.jpg", "_DSC6507.jpg",
    "_DSC6570.jpg", "_DSC6533.jpg", "_DSC6605.jpg", "_DSC6647.jpg", "_DSC6306.jpg",
    "_DSC6682.jpg", "_DSC6542.jpg", "_DSC6641.jpg", "_DSC6614.jpg", "_DSC6756.jpg",
    "_DSC6616.jpg", "_DSC6372.jpg", "_DSC6825.jpg", "_DSC6835.jpg", "lucas-book-closeup.jpg"
  ].map((file, index) => {
    const id = file.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
    const path = `assets/media/photos/book/${encodeURIComponent(file)}`;
    return {
      id,
      index: String(index + 1).padStart(2, "0"),
      full: path,
      thumb: `assets/media/photos/book/thumbs/${id}.jpg?v=2`,
      downloadName: file,
      alt: { ca: "Lucas Carrasco", es: "Lucas Carrasco", en: "Lucas Carrasco" }
    };
  }),

  collagePhotos: [
    "escena-individual.jpg",
    "escena-grupal.jpg",
    "20241127_194703.jpg",
    "WhatsApp Image 2026-12-09 at 11.53.21 (2).jpeg",
    "20241216_183844.jpg",
    "Captura.PNG",
    "IMG_20240826_222647_403.jpg",
    "IMG-20260524-WA0005.jpg",
    "WhatsApp Image 2026-12-09 at 11.53.20.jpeg",
    "WhatsApp Image 2026-12-09 at 11.53.19.jpeg",
    "WhatsApp Image 2026-12-09 at 11.53.20 (2).jpeg",
    "IMG-20260524-WA0003.jpg",
    "IMG-20260524-WA0014.jpg",
    "WhatsApp Image 2026-12-09 at 11.53.19 (2).jpeg",
    "DSC4459.jpg",
    "20250225_185806.jpg",
    "aladin 2.PNG",
    "WhatsApp Image 2026-12-11 at 21.38.43 (1).jpeg",
    "poster_sexo pudor y lágrimas.jpg",
    "IMG-20260320-WA0049.jpg",
    "IMG_9117.JPG",
    "WhatsApp Image 2026-12-09 at 11.53.18.jpeg",
    "WhatsApp Image 2026-12-09 at 11.53.20 (1).jpeg",
    "IMG_8774.JPG",
    "DSC4472.jpg",
    "IMG-20260326-WA0010.jpg",
    "WhatsApp Image 2026-12-11 at 21.38.43.jpeg",
    "aladin 1.PNG",
    "IMG-20260129-WA0003.jpg",
    "WhatsApp Image 2026-12-11 at 21.38.42.jpeg",
  ].map((file) => {
    const id = file.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
    const path = `assets/media/photos/collage/${encodeURIComponent(file)}`;
    const dimensions = {
    "escena-individual.jpg": [1125, 750],
    "escena-grupal.jpg": [5184, 3456],
    "20241127_194703.jpg": [694, 928],
    "20241216_183844.jpg": [694, 928],
    "20250225_185806.jpg": [694, 928],
    "aladin 1.PNG": [769, 807],
    "aladin 2.PNG": [766, 822],
    "Captura.PNG": [565, 629],
    "DSC4459.jpg": [1067, 1600],
    "DSC4472.jpg": [1067, 1600],
    "IMG_20240826_222647_403.jpg": [1125, 750],
    "IMG_8774.JPG": [1600, 1067],
    "IMG_9117.JPG": [1600, 1067],
    "IMG-20260129-WA0003.jpg": [1080, 1080],
    "IMG-20260320-WA0049.jpg": [1600, 1200],
    "IMG-20260326-WA0010.jpg": [682, 948],
    "IMG-20260524-WA0003.jpg": [1200, 1600],
    "IMG-20260524-WA0005.jpg": [1200, 1600],
    "IMG-20260524-WA0014.jpg": [1200, 1600],
    "poster_sexo pudor y lágrimas.jpg": [1130, 1600],
    "WhatsApp Image 2026-12-09 at 11.53.18.jpeg": [1600, 739],
    "WhatsApp Image 2026-12-09 at 11.53.19 (2).jpeg": [1600, 739],
    "WhatsApp Image 2026-12-09 at 11.53.19.jpeg": [1600, 739],
    "WhatsApp Image 2026-12-09 at 11.53.20 (1).jpeg": [739, 1600],
    "WhatsApp Image 2026-12-09 at 11.53.20 (2).jpeg": [1600, 1200],
    "WhatsApp Image 2026-12-09 at 11.53.20.jpeg": [1600, 739],
    "WhatsApp Image 2026-12-09 at 11.53.21 (2).jpeg": [1600, 1200],
    "WhatsApp Image 2026-12-11 at 21.38.42.jpeg": [1200, 1600],
    "WhatsApp Image 2026-12-11 at 21.38.43 (1).jpeg": [1600, 1200],
    "WhatsApp Image 2026-12-11 at 21.38.43.jpeg": [1200, 1600],
    };
    const [width, height] = dimensions[file] || [1200, 800];
    return {
      id,
      full: path,
      thumb: `assets/media/photos/collage/thumbs/${id}.jpg?v=2`,
      width,
      height,
      downloadName: file,
      alt: { ca: "Moment compartit amb Lucas Carrasco", es: "Momento compartido con Lucas Carrasco", en: "A shared moment with Lucas Carrasco" }
    };
  }),

  credits: [
    {
      year: "2026",
      category: "film",
      project: { ca: "EL SARTENAZO", es: "EL SARTENAZO", en: "EL SARTENAZO" },
      role: { ca: "Lucas Carrasco · Najwa Martínez", es: "Lucas Carrasco · Najwa Martínez", en: "Lucas Carrasco · Najwa Martínez" },
      director: { ca: "Cristian Valencia", es: "Cristian Valencia", en: "Cristian Valencia" },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
      youtubeId: "NEjjSbhPIzo",
      highlight: true
    },
    {
      year: "2026",
      category: "film",
      project: { ca: "JUEGUITOS", es: "JUEGUITOS", en: "JUEGUITOS" },
      role: { ca: "Lucas Carrasco · Luz Castillo", es: "Lucas Carrasco · Luz Castillo", en: "Lucas Carrasco · Luz Castillo" },
      director: { ca: "Isona González", es: "Isona González", en: "Isona González" },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
      youtubeId: "QipNXvaawlQ",
      highlight: true
    },
    {
      year: "2026",
      category: "film",
      project: { ca: "LA LECHE", es: "LA LECHE", en: "LA LECHE" },
      role: { ca: "Lucas Carrasco · Henar Cano", es: "Lucas Carrasco · Henar Cano", en: "Lucas Carrasco · Henar Cano" },
      director: { ca: "Leonardo M. Tabacu", es: "Leonardo M. Tabacu", en: "Leonardo M. Tabacu" },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
      youtubeId: "wyPOl2sacQA",
      highlight: true
    },
    {
      year: "2026",
      category: "film",
      project: { ca: "DECIDÍ NO IR", es: "DECIDÍ NO IR", en: "DECIDÍ NO IR" },
      role: { ca: "Lucas Carrasco · Aina Avila", es: "Lucas Carrasco · Aina Avila", en: "Lucas Carrasco · Aina Avila" },
      director: { ca: "Nagib Ghodbane", es: "Nagib Ghodbane", en: "Nagib Ghodbane" },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
      youtubeId: "wZMAn1WBTPs",
      highlight: true
    },
    {
      year: "2026",
      category: "film",
      project: { ca: "¿JUGAMOS AL TENIS?", es: "¿JUGAMOS AL TENIS?", en: "¿JUGAMOS AL TENIS?" },
      role: { ca: "Lucas Carrasco · Alison Tamayo", es: "Lucas Carrasco · Alison Tamayo", en: "Lucas Carrasco · Alison Tamayo" },
      director: { ca: "Marc Estévez", es: "Marc Estévez", en: "Marc Estévez" },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
      youtubeId: "g8hDXwHl4xQ",
      highlight: true
    },
    {
      year: "2026",
      category: "film",
      project: { ca: "CÁLLATE - monólogo", es: "CÁLLATE - monólogo", en: "CÁLLATE - monologue" },
      role: { ca: "Lucas Carrasco", es: "Lucas Carrasco", en: "Lucas Carrasco" },
      director: { ca: "Alex Murrull", es: "Alex Murrull", en: "Alex Murrull" },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
      youtubeId: "miwvg683dUI",
      highlight: true
    },
    {
      year: "2026",
      category: "theater",
      project: {
        ca: "Sexo, pudor y lágrimas",
        es: "Sexo, pudor y lágrimas",
        en: "Sexo, pudor y lágrimas"
      },
      role: {
        ca: "Tomás",
        es: "Tomás",
        en: "Tomás"
      },
      director: {
        ca: "El Plató de Cinema · Dir. Hugo Guzmán",
        es: "El Plató de Cinema · Dir. Hugo Guzmán",
        en: "El Plató de Cinema · Dir. Hugo Guzmán"
      },
      medium: { ca: "Teatre", es: "Teatro", en: "Theater" },
      photos: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"].map((name) => `assets/media/photos/credits/sexo-pudor-y-lagrimas/${name}`),
      highlight: false
    },
    {
      year: "2026",
      category: "theater",
      project: { ca: "Amén", es: "Amén", en: "Amén" },
      role: {
        ca: "Jesús · Microteatre",
        es: "Jesús · Microteatro",
        en: "Jesús · Microtheater"
      },
      director: {
        ca: "Dir. Juanca González",
        es: "Dir. Juanca González",
        en: "Dir. Juanca González"
      },
      medium: { ca: "Teatre", es: "Teatro", en: "Theater" },
      photos: ["1.jpg", "2.jpeg", "3.PNG", "4.jpeg", "5.jpeg"].map((name) => `assets/media/photos/credits/amen/${name}`),
      highlight: false
    },
    {
      year: "2024",
      category: "film",
      project: {
        ca: "Ángel Ángel",
        es: "Ángel Ángel",
        en: "Ángel Ángel"
      },
      role: {
        ca: "Ángel",
        es: "Ángel",
        en: "Ángel"
      },
      director: {
        ca: "El Plató de Cinema · Dir. Juan Rueda",
        es: "El Plató de Cinema · Dir. Juan Rueda",
        en: "El Plató de Cinema · Dir. Juan Rueda"
      },
      medium: { ca: "Curtmetratge", es: "Cortometraje", en: "Short Film" },
      highlight: false
    },
    {
      year: "2023–2026",
      category: "training",
      project: {
        ca: "Estudis superiors d'interpretació",
        es: "Estudios superiores de interpretación",
        en: "Higher Studies in Acting"
      },
      role: {
        ca: "Formació actoral",
        es: "Formación actoral",
        en: "Acting studies"
      },
      director: {
        ca: "El Plató de Cinema",
        es: "El Plató de Cinema",
        en: "El Plató de Cinema"
      },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2025–2026",
      category: "training",
      project: {
        ca: "Shakespeare",
        es: "Shakespeare",
        en: "Shakespeare"
      },
      role: {
        ca: "Interpretació",
        es: "Interpretación",
        en: "Acting"
      },
      director: {
        ca: "Pepe Castejón",
        es: "Pepe Castejón",
        en: "Pepe Castejón"
      },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2024–2025",
      category: "training",
      project: {
        ca: "Màscara neutra i Commedia dell'Arte",
        es: "Máscara neutra y Commedia dell'Arte",
        en: "Neutral Mask & Commedia dell'Arte"
      },
      role: { ca: "Interpretació", es: "Interpretación", en: "Acting" },
      director: { ca: "Pepe Castejón", es: "Pepe Castejón", en: "Pepe Castejón" },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2023–2024",
      category: "training",
      project: { ca: "Esgrima escènica", es: "Esgrima escénica", en: "Stage Combat" },
      role: { ca: "Combat escènic", es: "Combate escénico", en: "Stage combat" },
      director: { ca: "Isaac Morera", es: "Isaac Morera", en: "Isaac Morera" },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2023–2024",
      category: "training",
      project: { ca: "Clown", es: "Clown", en: "Clown" },
      role: { ca: "Interpretació", es: "Interpretación", en: "Acting" },
      director: { ca: "Miner Montell", es: "Miner Montell", en: "Miner Montell" },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2023–2024",
      category: "training",
      project: {
        ca: "Dansa contemporània",
        es: "Danza contemporánea",
        en: "Contemporary Dance"
      },
      role: { ca: "Dansa", es: "Danza", en: "Dance" },
      director: { ca: "Valeria Vázquez", es: "Valeria Vázquez", en: "Valeria Vázquez" },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2022",
      category: "training",
      project: {
        ca: "Pro-Actor Core Essentials",
        es: "Pro-Actor Core Essentials",
        en: "Pro-Actor Core Essentials"
      },
      role: { ca: "Interpretació", es: "Interpretación", en: "Acting" },
      director: {
        ca: "VADA · Vancouver, Canadà",
        es: "VADA · Vancouver, Canadá",
        en: "VADA · Vancouver, Canada"
      },
      medium: { ca: "Formació", es: "Formación", en: "Training" },
      highlight: false
    }
  ]
};







