/**
 * LUCAS CARRASCO — Actor Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update Lucas's biography, physical specs, credits,
 * training, representation, social profiles, videobook scenes, and gallery.
 * Supports both Spanish (es) and English (en) seamlessly.
 */

window.ACTOR_DATA = {
  meta: {
    name: "Lucas Carrasco",
    firstName: "Lucas",
    lastName: "Carrasco",
    defaultLang: "es",
    email: "contacto@lucascarrasco.com", // Replace with Lucas's real email
    phone: "+34 600 000 000",           // Replace with Lucas's or agent's phone
    location: {
      es: "Madrid, España · Disponibilidad internacional",
      en: "Madrid, Spain · Available internationally"
    },
    coordinates: "40.4168° N · 3.7038° W",
    socials: {
      instagram: "https://instagram.com/", // Replace with real profile
      imdb: "https://www.imdb.com/",       // Replace with IMDb page when live
      vimeo: "https://vimeo.com/"          // Replace with Vimeo / YouTube reel link
    }
  },

  i18n: {
    es: {
      nav: {
        videobook: "Videobook",
        book: "Book",
        profile: "Perfil",
        credits: "Trayectoria",
        contact: "Contacto",
        watchReel: "Ver Reel"
      },
      hero: {
        eyebrow: "ACTOR · CINE & TEATRO",
        tagline: "Presencia contenida, verdad escénica y pulso cinematográfico. Nuevo talento disponible para largometrajes, series y teatro.",
        ctaPrimary: "Ver Videobook",
        ctaSecondary: "Explorar Book",
        metaDisciplineLabel: "DISCIPLINAS",
        metaDisciplineValue: "Cine · Teatro · Series",
        metaLanguagesLabel: "IDIOMAS",
        metaLanguagesValue: "Español · Inglés",
        metaStatusLabel: "REPRESENTACIÓN",
        metaStatusValue: "Abierto a casting & agencia",
        scrollHint: "DESLIZAR"
      },
      videobook: {
        index: "01 / VIDEOBOOK",
        title: "Escenas & Showreel",
        subtitle: "Material interpretativo ante cámara. Rodaje naturalista en plano íntimo y ritmo cinematográfico.",
        featuredTag: "ESCENA DESTACADA",
        playLabel: "Reproducir escena",
        durationLabel: "DURACIÓN",
        formatLabel: "FORMATO",
        formatValue: "1080p · 25 fps · 16:9",
        coStarLabel: "CON",
        playlistHeading: "ARCHIVO DE ESCENAS",
        openCinema: "Pantalla cine"
      },
      book: {
        index: "02 / BOOK FOTOGRÁFICO",
        title: "Estudio & Registro",
        subtitle: "Selección fotográfica de estudio orientada a dirección de casting: primeros planos, perfil y editorial de cuerpo entero.",
        filters: {
          all: "Todas",
          closeup: "Primer plano",
          editorial: "Editorial",
          casting: "Casting"
        },
        viewAction: "Ampliar",
        downloadPhoto: "Descargar foto HD",
        printDossier: "Imprimir Dossier / Comp Card"
      },
      profile: {
        index: "03 / PERFIL ARTÍSTICO",
        title: "Presencia ante cámara y escena",
        quote: "«Buscar la verdad en el silencio, antes de que llegue la primera palabra.»",
        bioParagraphs: [
          "Lucas Carrasco es un actor emergente formado en interpretación para teatro y cámara. Su trabajo combina una mirada introspectiva y vulnerable con una gran precisión física, transitando con naturalidad entre el drama contemporáneo, el cine de autor y la escena teatral.",
          "En esta etapa inicial de su trayectoria profesional, colabora con jóvenes cineastas, compañías teatrales y laboratorios de creación escénica, construyendo un registro honesto y versátil adaptable tanto a producciones independientes como a ficción televisiva."
        ],
        specsTitle: "FICHA TÉCNICA",
        skillsTitle: "HABILIDADES & REGISTROS",
        specs: [
          { label: "Edad actoral", value: "18 – 25 años" },
          { label: "Estatura", value: "1,78 m" },
          { label: "Ojos", value: "Castaño oscuro" },
          { label: "Cabello", value: "Castaño" },
          { label: "Idiomas", value: "Español (Nativo) · Inglés (Fluido)" },
          { label: "Residencia", value: "Madrid · Disponibilidad nacional e internacional" }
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
        index: "04 / TRAYECTORIA & FORMACIÓN",
        title: "Créditos seleccionados",
        subtitle: "Producciones audiovisuales, montajes escénicos y formación actoral. Plantilla preparada para actualizar con cada nuevo estreno.",
        filters: {
          all: "Todo",
          film: "Cine & Audiovisual",
          theater: "Teatro",
          training: "Formación"
        },
        colYear: "AÑO",
        colProject: "PROYECTO / PROGRAMA",
        colRole: "ROL / ESPECIALIDAD",
        colDirector: "DIRECCIÓN / CENTRO",
        colCategory: "MEDIO"
      },
      contact: {
        index: "05 / CONTACTO & REPRESENTACIÓN",
        title: "Hablemos del próximo proyecto",
        subtitle: "Disponible para pruebas de casting, self-tapes en 24–48 h, proyectos de cine independiente, ficción y teatro.",
        directTitle: "Contacto directo",
        copyEmail: "Copiar email",
        copiedEmail: "Email copiado",
        repTitle: "Representación",
        repStatus: "Contratación directa · Abierto a representación",
        repNote: "Actualmente gestionando pruebas y contrataciones de forma directa. Si representas una agencia o dirección de casting, solicita el dossier completo.",
        industryTitle: "Material & Enlaces",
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
        formSuccess: "Se ha preparado el mensaje. También puedes escribir directamente a"
      },
      footer: {
        privateBadge: "PORTFOLIO PRIVADO · PREVIEW",
        rights: "Todos los derechos reservados."
      }
    },

    en: {
      nav: {
        videobook: "Showreel",
        book: "Lookbook",
        profile: "Profile",
        credits: "Credits",
        contact: "Contact",
        watchReel: "Watch Reel"
      },
      hero: {
        eyebrow: "ACTOR · FILM & THEATER",
        tagline: "Restrained presence, stage truth, and cinematic instinct. Emerging talent available for feature film, television, and theater.",
        ctaPrimary: "Watch Showreel",
        ctaSecondary: "Explore Lookbook",
        metaDisciplineLabel: "DISCIPLINES",
        metaDisciplineValue: "Film · Theater · Series",
        metaLanguagesLabel: "LANGUAGES",
        metaLanguagesValue: "Spanish · English",
        metaStatusLabel: "REPRESENTATION",
        metaStatusValue: "Open to casting & agency",
        scrollHint: "SCROLL"
      },
      videobook: {
        index: "01 / SHOWREEL & SCENES",
        title: "On-Camera Work",
        subtitle: "Naturalistic dramatic camera work filmed in intimate framing with European cinema pacing.",
        featuredTag: "FEATURED SCENE",
        playLabel: "Play scene",
        durationLabel: "RUNTIME",
        formatLabel: "FORMAT",
        formatValue: "1080p · 25 fps · 16:9",
        coStarLabel: "WITH",
        playlistHeading: "SCENE ARCHIVE",
        openCinema: "Cinema mode"
      },
      book: {
        index: "02 / PHOTOGRAPHY BOOK",
        title: "Studio & Range",
        subtitle: "Curated studio portraits for casting directors: dramatic close-ups, clean casting headshots, profile, and full-length editorial.",
        filters: {
          all: "All",
          closeup: "Close-Up",
          editorial: "Editorial",
          casting: "Casting"
        },
        viewAction: "Inspect",
        downloadPhoto: "Download HD Photo",
        printDossier: "Print Casting Comp Card"
      },
      profile: {
        index: "03 / ACTOR PROFILE",
        title: "Presence for screen and stage",
        quote: "“Finding truth in the silence, before the first line is even spoken.”",
        bioParagraphs: [
          "Lucas Carrasco is an emerging actor trained for both screen and stage. His work combines quiet emotional vulnerability with grounded physical precision, moving naturally between contemporary drama, arthouse cinema, and live theater.",
          "At the opening chapter of his career, he collaborates with emerging filmmakers, stage directors, and acting studios—building an honest, versatile screen presence ready for independent film, television drama, and theatrical productions."
        ],
        specsTitle: "CASTING SPECS",
        skillsTitle: "SKILLS & RANGE",
        specs: [
          { label: "Playing Age", value: "18 – 25" },
          { label: "Height", value: "178 cm / 5'10\"" },
          { label: "Eyes", value: "Dark Brown" },
          { label: "Hair", value: "Brown" },
          { label: "Languages", value: "Spanish (Native) · English (Fluent)" },
          { label: "Base", value: "Madrid · National & International travel" }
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
        index: "04 / CREDITS & TRAINING",
        title: "Selected Credits",
        subtitle: "Screen scenes, stage productions, and formal acting training. Structured for instant updates as new credits premiere.",
        filters: {
          all: "All",
          film: "Film & Screen",
          theater: "Theater",
          training: "Training"
        },
        colYear: "YEAR",
        colProject: "PROJECT / PROGRAM",
        colRole: "ROLE / FOCUS",
        colDirector: "DIRECTOR / SCHOOL",
        colCategory: "MEDIUM"
      },
      contact: {
        index: "05 / CONTACT & REPRESENTATION",
        title: "Let’s discuss your next project",
        subtitle: "Available for casting calls, 24–48h self-tapes, independent cinema, television drama, and stage productions.",
        directTitle: "Direct Contact",
        copyEmail: "Copy email",
        copiedEmail: "Email copied",
        repTitle: "Representation",
        repStatus: "Direct booking · Open to representation",
        repNote: "Currently managing casting inquiries directly. Talent agents and casting directors are welcome to request the full press kit or schedule a meeting.",
        industryTitle: "Materials & Profiles",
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
        formSuccess: "Email draft ready. You can also reach Lucas directly at"
      },
      footer: {
        privateBadge: "PRIVATE PORTFOLIO · PREVIEW",
        rights: "All rights reserved."
      }
    }
  },

  scenes: [
    {
      id: "najwa-y-lucas",
      number: "01",
      title: {
        es: "Najwa y Lucas",
        en: "Najwa & Lucas"
      },
      category: {
        es: "Escena Dramática · Cámara",
        en: "Dramatic Scene · On-Camera"
      },
      description: {
        es: "Escena dialogada en plano íntimo junto a Najwa. Trabajo de escucha, tensión contenida y ritmo naturalista.",
        en: "Intimate dramatic two-hander opposite Najwa. Focused on active listening, restrained tension, and naturalistic rhythm."
      },
      coStar: "Najwa",
      year: "2026",
      duration: "03:33",
      videoSrc: "assets/media/video/videobook-najwa-y-lucas.mp4",
      posterSrc: "assets/media/video/videobook-poster.jpg",
      available: true
    },
    {
      id: "monologo-teatro",
      number: "02",
      title: {
        es: "Monólogo Contemporáneo",
        en: "Contemporary Monologue"
      },
      category: {
        es: "Teatro · Próximo rodaje",
        en: "Theater · Upcoming"
      },
      description: {
        es: "Espacio reservado para escena teatral o monólogo dramático. Añade aquí el archivo MP4 cuando esté montado.",
        en: "Reserved slot for a stage excerpt or dramatic monologue. Drop in the MP4 asset once edited."
      },
      coStar: "Solo",
      year: "2026",
      duration: "—",
      videoSrc: "",
      posterSrc: "assets/media/photos/lucas-closeup-intense-md.jpg",
      available: false
    },
    {
      id: "showreel-compilado",
      number: "03",
      title: {
        es: "Showreel Completo 2026",
        en: "Full Showreel 2026"
      },
      category: {
        es: "Cine & Ficción · En producción",
        en: "Film & Fiction · In Production"
      },
      description: {
        es: "Montaje compacto de 90 segundos reuniendo los próximos proyectos audiovisuales y registros de contraste.",
        en: "Compact 90-second montage uniting upcoming screen projects and contrasting dramatic beats."
      },
      coStar: "Varios",
      year: "2026",
      duration: "—",
      videoSrc: "",
      posterSrc: "assets/media/photos/lucas-editorial-stool-md.jpg",
      available: false
    }
  ],

  photos: [
    {
      id: "editorial-stool",
      index: "01",
      category: "editorial",
      layout: "tall",
      full: "assets/media/photos/lucas-editorial-stool.jpg",
      thumb: "assets/media/photos/lucas-editorial-stool-md.jpg",
      title: { es: "Estudio · Cuerpo Entero", en: "Studio · Full Length" },
      tag: { es: "Editorial", en: "Editorial" },
      specs: "4000 × 6000 · Color",
      alt: {
        es: "Lucas Carrasco sentado en taburete de estudio con chaqueta de cuero negra y luz lateral dramática",
        en: "Lucas Carrasco seated on a studio stool in black leather jacket under dramatic diagonal lighting"
      }
    },
    {
      id: "closeup-intense",
      index: "02",
      category: "closeup",
      layout: "featured",
      full: "assets/media/photos/lucas-closeup-intense.jpg",
      thumb: "assets/media/photos/lucas-closeup-intense-md.jpg",
      title: { es: "Primer Plano · Intensidad", en: "Close-Up · Dramatic Gaze" },
      tag: { es: "Primer plano", en: "Close-Up" },
      specs: "4000 × 6000 · Color",
      alt: {
        es: "Primer plano cinematográfico de Lucas Carrasco mirando a cámara con iluminación suave lateral",
        en: "Cinematic tight close-up portrait of Lucas Carrasco with soft side-key lighting"
      }
    },
    {
      id: "portrait-studio",
      index: "03",
      category: "editorial",
      layout: "standard",
      full: "assets/media/photos/lucas-portrait-studio.jpg",
      thumb: "assets/media/photos/lucas-portrait-studio-md.jpg",
      title: { es: "Retrato de Estudio · Negro", en: "Studio Portrait · Noir" },
      tag: { es: "Editorial", en: "Editorial" },
      specs: "4000 × 6000 · Color",
      alt: {
        es: "Retrato de medio plano de Lucas Carrasco con camiseta negra y gesto expresivo",
        en: "Medium studio portrait of Lucas Carrasco in black tee with sculptural hand gesture"
      }
    },
    {
      id: "mid-portrait",
      index: "04",
      category: "closeup",
      layout: "standard",
      full: "assets/media/photos/lucas-mid-portrait.jpg",
      thumb: "assets/media/photos/lucas-mid-portrait-md.jpg",
      title: { es: "Mirada Directa · Cámara", en: "Direct Gaze · Screen Test" },
      tag: { es: "Primer plano", en: "Close-Up" },
      specs: "4000 × 6000 · Color",
      alt: {
        es: "Plano medio corto de Lucas Carrasco con camiseta negra sin mangas sobre fondo neutro",
        en: "Medium close-up of Lucas Carrasco in black tank against a neutral studio backdrop"
      }
    },
    {
      id: "profile",
      index: "05",
      category: "casting",
      layout: "standard",
      full: "assets/media/photos/lucas-profile.jpg",
      thumb: "assets/media/photos/lucas-profile-md.jpg",
      title: { es: "Estudio de Perfil", en: "Side Profile Study" },
      tag: { es: "Casting", en: "Casting" },
      specs: "4000 × 6000 · Color",
      alt: {
        es: "Fotografía de perfil de Lucas Carrasco para ficha de dirección de casting",
        en: "Clean casting side-profile photograph of Lucas Carrasco"
      }
    },
    {
      id: "headshot-white",
      index: "06",
      category: "casting",
      layout: "wide",
      full: "assets/media/photos/lucas-headshot-white.jpg",
      thumb: "assets/media/photos/lucas-headshot-white-md.jpg",
      title: { es: "Headshot Natural · Blanco", en: "Natural Casting Headshot" },
      tag: { es: "Casting", en: "Casting" },
      specs: "4000 × 6000 · Color",
      alt: {
        es: "Retrato natural de casting de Lucas Carrasco con camiseta blanca sobre fondo neutro",
        en: "Clean natural casting headshot of Lucas Carrasco in white t-shirt"
      }
    }
  ],

  credits: [
    {
      year: "2026",
      category: "film",
      project: { es: "Najwa y Lucas", en: "Najwa & Lucas" },
      role: { es: "Protagonista (Lucas)", en: "Lead (Lucas)" },
      director: { es: "Escena de Videobook · Ficción", en: "Showreel Scene · Narrative" },
      medium: { es: "Audiovisual", en: "Screen" },
      highlight: true
    },
    {
      year: "2025",
      category: "theater",
      project: { es: "Muestra de Teatro Contemporáneo [Editar título]", en: "Contemporary Stage Showcase [Edit title]" },
      role: { es: "Reparto principal", en: "Featured Cast" },
      director: { es: "Sala / Compañía [Editar]", en: "Theater / Company [Edit]" },
      medium: { es: "Teatro", en: "Theater" },
      highlight: false
    },
    {
      year: "2025",
      category: "film",
      project: { es: "Cortometraje Independiente [Editar título]", en: "Independent Short Film [Edit title]" },
      role: { es: "Secundario", en: "Supporting" },
      director: { es: "Dir. [Nombre del director]", en: "Dir. [Director Name]" },
      medium: { es: "Cortometraje", en: "Short Film" },
      highlight: false
    },
    {
      year: "2024 – 2026",
      category: "training",
      project: { es: "Interpretación ante la Cámara y Técnica Escénica", en: "Screen Acting & Stage Technique" },
      role: { es: "Formación regular", en: "Core Training" },
      director: { es: "Escuela de Interpretación [Editar centro]", en: "Acting Studio [Edit institution]" },
      medium: { es: "Formación", en: "Training" },
      highlight: false
    },
    {
      year: "2024",
      category: "training",
      project: { es: "Entrenamiento de Voz, Cuerpo y Análisis de Texto", en: "Voice, Movement & Script Analysis" },
      role: { es: "Seminario intensivo", en: "Intensive Workshop" },
      director: { es: "Docente / Estudio [Editar]", en: "Coach / Studio [Edit]" },
      medium: { es: "Formación", en: "Training" },
      highlight: false
    }
  ]
};
