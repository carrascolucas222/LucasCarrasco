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
    email: "contacto@lucascarrasco.com", // Replace with Lucas's real email
    phone: "+34 600 000 000",           // Replace with Lucas's or agent's phone
    location: {
      ca: "Barcelona · Disponibilitat nacional i internacional",
      es: "Barcelona · Disponibilidad nacional e internacional",
      en: "Barcelona, Spain · Available internationally"
    },
    coordinates: "41.3874° N · 2.1686° E",
    socials: {
      instagram: "https://instagram.com/", // Replace with real profile
      imdb: "https://www.imdb.com/",       // Replace with IMDb page when live
      vimeo: "https://vimeo.com/"          // Replace with Vimeo / YouTube reel link
    }
  },

  i18n: {
    ca: {
      pageTitle: "Lucas Carrasco — Actor · Cinema i Teatre",
      nav: {
        home: "Inici",
        videobook: "Videobook",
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
        eyebrow: "ACTOR · CINEMA I TEATRE · BARCELONA",
        tagline: "Presència continguda, veritat escènica i pols cinematogràfic. Nou talent resident a Barcelona disponible per a cinema, sèries i teatre.",
        ctaPrimary: "Veure Videobook",
        ctaSecondary: "Explorar Book",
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
        title: "Escenes & Showreel",
        subtitle: "Material interpretatiu davant de càmera. Rodatge naturalista en pla íntim i ritme cinematogràfic.",
        featuredTag: "ESCENA DESTACADA",
        playLabel: "Reproduir escena",
        durationLabel: "DURADA",
        formatLabel: "FORMAT",
        formatValue: "1080p · 25 fps · 16:9",
        coStarLabel: "AMB",
        playlistHeading: "ARXIU D'ESCENES",
        openCinema: "Pantalla cinema"
      },
      book: {
        index: "02 / BOOK FOTOGRÀFIC",
        title: "Estudi & Registre",
        subtitle: "Selecció fotogràfica d'estudi orientada a direcció de càsting: primers plans, perfil i editorial de cos sencer.",
        filters: {
          all: "Totes",
          closeup: "Primer pla",
          editorial: "Editorial",
          casting: "Càsting"
        },
        viewAction: "Ampliar",
        downloadPhoto: "Descarregar foto HD",
        printDossier: "Imprimir Dossier / Comp Card"
      },
      profile: {
        index: "03 / PERFIL ARTÍSTIC",
        title: "Presència davant de càmera i escena",
        quote: "«Buscar la veritat en el silenci, abans que arribi la primera paraula.»",
        bioParagraphs: [
          "Lucas Carrasco és un actor emergent establert a Barcelona i format en interpretació per a teatre i càmera. El seu treball combina una mirada introspectiva i vulnerable amb una interpretació precisa i natural, transitant entre el drama contemporani, el cinema i l'escena teatral.",
          "En aquesta etapa inicial de la seva trajectòria professional, col·labora amb joves cineastes, companyies teatrals i laboratoris de creació escènica, construint un registre honest i versàtil en català, castellà i anglès."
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
        index: "04 / CURRÍCULUM",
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
        colRole: "ROL / ESPECIALITAT",
        colDirector: "DIRECCIÓ / CENTRE",
        colCategory: "ÀMBIT",
        watchBadge: "▶ VEURE ESCENA"
      },
      contact: {
        index: "05 / CONTACTE & REPRESENTACIÓ",
        title: "Parlem del pròxim projecte",
        subtitle: "Disponible a Barcelona i a escala internacional per a proves de càsting, self-tapes en 24–48 h, cinema independent, ficció i teatre.",
        directTitle: "Contacte directe",
        copyEmail: "Copiar email",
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
        privateBadge: "PORTFOLIO PRIVAT · PREVIEW",
        rights: "Tots els drets reservats."
      }
    },

    es: {
      pageTitle: "Lucas Carrasco — Actor · Cine & Teatro",
      nav: {
        home: "Inicio",
        videobook: "Videobook",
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
        eyebrow: "ACTOR · CINE & TEATRO · BARCELONA",
        tagline: "Presencia contenida, verdad escénica y pulso cinematográfico. Nuevo talento afincado en Barcelona disponible para largometrajes, series y teatro.",
        ctaPrimary: "Ver Videobook",
        ctaSecondary: "Explorar Book",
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
          "Lucas Carrasco es un actor emergente afincado en Barcelona, formado en interpretación para teatro y cámara. Su trabajo combina una mirada introspectiva y vulnerable con una interpretación precisa y natural, entre el drama contemporáneo, el cine y la escena teatral.",
          "En esta etapa inicial de su trayectoria profesional, colabora con jóvenes cineastas, compañías teatrales y laboratorios de creación escénica, construyendo un registro honesto y versátil en catalán, español e inglés."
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
        index: "04 / CURRÍCULUM",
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
        colRole: "ROL / ESPECIALIDAD",
        colDirector: "DIRECCIÓN / CENTRO",
        colCategory: "ÁMBITO",
        watchBadge: "▶ VER ESCENA"
      },
      contact: {
        index: "05 / CONTACTO & REPRESENTACIÓN",
        title: "Hablemos del próximo proyecto",
        subtitle: "Disponible en Barcelona y a nivel internacional para pruebas de casting, self-tapes en 24–48 h, cine independiente, ficción y teatro.",
        directTitle: "Contacto directo",
        copyEmail: "Copiar email",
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
        privateBadge: "PORTFOLIO PRIVADO · PREVIEW",
        rights: "Todos los derechos reservados."
      }
    },

    en: {
      pageTitle: "Lucas Carrasco — Actor · Film & Theater",
      nav: {
        home: "Home",
        videobook: "Showreel",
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
        eyebrow: "ACTOR · FILM & THEATER · BARCELONA",
        tagline: "Restrained presence, stage truth, and cinematic instinct. Barcelona-based emerging talent available for feature film, television, and theater.",
        ctaPrimary: "Watch Showreel",
        ctaSecondary: "Explore Lookbook",
        metaDisciplineLabel: "DISCIPLINES",
        metaDisciplineValue: "Film · Theater · Series",
        metaLanguagesLabel: "LANGUAGES",
        metaLanguagesValue: "Catalan · Spanish · English",
        metaResidenceLabel: "BASE",
        metaResidenceValue: "Barcelona · International",
        indexHeading: "PORTFOLIO SECTIONS"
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
          "Lucas Carrasco is a Barcelona-based emerging actor trained for both screen and stage. His work combines quiet emotional vulnerability with precise, naturalistic acting across contemporary drama, film, and theater.",
          "At the opening chapter of his career, he collaborates with emerging filmmakers, stage directors, and acting studios—building an honest, versatile screen presence across Catalan, Spanish, and English productions."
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
        index: "04 / ACTING RÉSUMÉ",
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
        colRole: "ROLE / FOCUS",
        colDirector: "DIRECTOR / SCHOOL",
        colCategory: "FIELD",
        watchBadge: "▶ WATCH SCENE"
      },
      contact: {
        index: "05 / CONTACT & REPRESENTATION",
        title: "Let’s discuss your next project",
        subtitle: "Based in Barcelona and available internationally for casting calls, 24–48h self-tapes, independent cinema, television drama, and theater.",
        directTitle: "Direct Contact",
        copyEmail: "Copy email",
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
        ca: "Najwa i Lucas",
        es: "Najwa y Lucas",
        en: "Najwa & Lucas"
      },
      category: {
        ca: "Escena Dramàtica · Càmera",
        es: "Escena Dramática · Cámara",
        en: "Dramatic Scene · On-Camera"
      },
      description: {
        ca: "Escena dialogada en pla íntim amb la Najwa. Treball d'escolta, tensió continguda i ritme naturalista.",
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
        ca: "Monòleg Contemporani",
        es: "Monólogo Contemporáneo",
        en: "Contemporary Monologue"
      },
      category: {
        ca: "Teatre · Pròxim rodatge",
        es: "Teatro · Próximo rodaje",
        en: "Theater · Upcoming"
      },
      description: {
        ca: "Espai reservat per a escena teatral o monòleg dramàtic. Afegeix aquí el fitxer MP4 quan estigui muntat.",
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
        ca: "Showreel Complet 2026",
        es: "Showreel Completo 2026",
        en: "Full Showreel 2026"
      },
      category: {
        ca: "Cinema & Ficció · En producció",
        es: "Cine & Ficción · En producción",
        en: "Film & Fiction · In Production"
      },
      description: {
        ca: "Muntatge compacte de 90 segons reunint els pròxims projectes audiovisuals i registres de contrast.",
        es: "Montaje compacto de 90 segundos reuniendo los próximos proyectos audiovisuales y registros de contraste.",
        en: "Compact 90-second montage uniting upcoming screen projects and contrasting dramatic beats."
      },
      coStar: "Varis",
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
      full: "assets/media/photos/lucas-editorial-stool.jpg",
      thumb: "assets/media/photos/lucas-editorial-stool-md.jpg",
      title: {
        ca: "Estudi · Cos Sencer",
        es: "Estudio · Cuerpo Entero",
        en: "Studio · Full Length"
      },
      tag: { ca: "Editorial", es: "Editorial", en: "Editorial" },
      specs: "4000 × 6000 · Color",
      alt: {
        ca: "Lucas Carrasco assegut en un tamboret d'estudi amb jaqueta de cuir negra i llum lateral dramàtica",
        es: "Lucas Carrasco sentado en taburete de estudio con chaqueta de cuero negra y luz lateral dramática",
        en: "Lucas Carrasco seated on a studio stool in black leather jacket under dramatic diagonal lighting"
      }
    },
    {
      id: "closeup-intense",
      index: "02",
      category: "closeup",
      full: "assets/media/photos/lucas-closeup-intense.jpg",
      thumb: "assets/media/photos/lucas-closeup-intense-md.jpg",
      title: {
        ca: "Primer Pla · Intensitat",
        es: "Primer Plano · Intensidad",
        en: "Close-Up · Dramatic Gaze"
      },
      tag: { ca: "Primer pla", es: "Primer plano", en: "Close-Up" },
      specs: "4000 × 6000 · Color",
      alt: {
        ca: "Primer pla cinematogràfic de Lucas Carrasco mirant a càmera amb il·luminació suau lateral",
        es: "Primer plano cinematográfico de Lucas Carrasco mirando a cámara con iluminación suave lateral",
        en: "Cinematic tight close-up portrait of Lucas Carrasco with soft side-key lighting"
      }
    },
    {
      id: "portrait-studio",
      index: "03",
      category: "editorial",
      full: "assets/media/photos/lucas-portrait-studio.jpg",
      thumb: "assets/media/photos/lucas-portrait-studio-md.jpg",
      title: {
        ca: "Retrat d'Estudi · Negre",
        es: "Retrato de Estudio · Negro",
        en: "Studio Portrait · Noir"
      },
      tag: { ca: "Editorial", es: "Editorial", en: "Editorial" },
      specs: "4000 × 6000 · Color",
      alt: {
        ca: "Retrat de pla mitjà de Lucas Carrasco amb samarreta negra i gest expressiu",
        es: "Retrato de medio plano de Lucas Carrasco con camiseta negra y gesto expresivo",
        en: "Medium studio portrait of Lucas Carrasco in black tee with sculptural hand gesture"
      }
    },
    {
      id: "mid-portrait",
      index: "04",
      category: "closeup",
      full: "assets/media/photos/lucas-mid-portrait.jpg",
      thumb: "assets/media/photos/lucas-mid-portrait-md.jpg",
      title: {
        ca: "Mirada Directa · Càmera",
        es: "Mirada Directa · Cámara",
        en: "Direct Gaze · Screen Test"
      },
      tag: { ca: "Primer pla", es: "Primer plano", en: "Close-Up" },
      specs: "4000 × 6000 · Color",
      alt: {
        ca: "Pla mitjà curt de Lucas Carrasco amb samarreta negra sense mànigues sobre fons neutre",
        es: "Plano medio corto de Lucas Carrasco con camiseta negra sin mangas sobre fondo neutro",
        en: "Medium close-up of Lucas Carrasco in black tank against a neutral studio backdrop"
      }
    },
    {
      id: "profile",
      index: "05",
      category: "casting",
      full: "assets/media/photos/lucas-profile.jpg",
      thumb: "assets/media/photos/lucas-profile-md.jpg",
      title: {
        ca: "Estudi de Perfil",
        es: "Estudio de Perfil",
        en: "Side Profile Study"
      },
      tag: { ca: "Càsting", es: "Casting", en: "Casting" },
      specs: "4000 × 6000 · Color",
      alt: {
        ca: "Fotografia de perfil de Lucas Carrasco per a fitxa de direcció de càsting",
        es: "Fotografía de perfil de Lucas Carrasco para ficha de dirección de casting",
        en: "Clean casting side-profile photograph of Lucas Carrasco"
      }
    },
    {
      id: "headshot-white",
      index: "06",
      category: "casting",
      full: "assets/media/photos/lucas-headshot-white.jpg",
      thumb: "assets/media/photos/lucas-headshot-white-md.jpg",
      title: {
        ca: "Headshot Natural · Blanc",
        es: "Headshot Natural · Blanco",
        en: "Natural Casting Headshot"
      },
      tag: { ca: "Càsting", es: "Casting", en: "Casting" },
      specs: "4000 × 6000 · Color",
      alt: {
        ca: "Retrat natural de càsting de Lucas Carrasco amb samarreta blanca sobre fons neutre",
        es: "Retrato natural de casting de Lucas Carrasco con camiseta blanca sobre fondo neutro",
        en: "Clean natural casting headshot of Lucas Carrasco in white t-shirt"
      }
    }
  ],

  credits: [
    {
      year: "2026",
      category: "film",
      project: {
        ca: "Najwa i Lucas",
        es: "Najwa y Lucas",
        en: "Najwa & Lucas"
      },
      role: {
        ca: "Protagonista (Lucas)",
        es: "Protagonista (Lucas)",
        en: "Lead (Lucas)"
      },
      director: {
        ca: "Escena de Videobook · Ficció",
        es: "Escena de Videobook · Ficción",
        en: "Showreel Scene · Narrative"
      },
      medium: { ca: "Audiovisual", es: "Audiovisual", en: "Screen" },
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
