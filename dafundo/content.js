/* ---------------------------------------------------------------------------
   Everything you may want to edit lives in this file.

   1. CONTACT  - your email / phone / WhatsApp
   2. FACTS    - the headline numbers. Anything left as null shows up as "—"
                 on the page, so you can spot what still needs filling in.
   3. PHOTOS   - order, room grouping and captions of the gallery
   4. I18N     - every piece of text on the site, in English and Portuguese

   After editing, just reload the page. No build step.
--------------------------------------------------------------------------- */

window.SITE = {
  /* YouTube video: https://www.youtube.com/watch?v=E_9EA0qzRO8
     This video has no high-resolution YouTube thumbnail, so the still shown
     before you press play is one of our own photos — set it here by slug. */
  videoId: "E_9EA0qzRO8",
  videoPoster: "02-pool-garden",

  contact: {
    email: "dafundo@vizazi.pt",
  },

  /* Floor plans, listed on plans/ (plans/index.html) in this order. `file` is a PDF
     in that same folder. Remove every row and the "Plans" link on the main page goes too. */
  plans: [
    { file: "planta-geral.pdf",
      en: "General floor plan", pt: "Planta geral",
      enText: "Ground-floor plan: every room numbered, with dimensions, built-in wardrobes, floor finishes and the pool.",
      ptText: "Planta do piso 0: compartimentos numerados, cotas, armários, pavimentos e piscina." },
    { file: "planta-tetos.pdf",
      en: "Ceiling plan", pt: "Planta de tetos",
      enText: "False ceilings, ceiling heights and light points.",
      ptText: "Tetos falsos, pés-direitos e pontos de luz." },
    { file: "planta-alteracoes.pdf",
      en: "Alterations plan", pt: "Planta de alterações",
      enText: "Walls taken down and walls built in the renovation.",
      ptText: "Paredes demolidas e paredes construídas na remodelação." },
    { file: "arranjos-exteriores.pdf",
      en: "Outdoor areas", pt: "Arranjos exteriores",
      enText: "Pool (2.00 × 4.50 m), lawn (15.90 m²), steps and technical area.",
      ptText: "Piscina (2,00 × 4,50 m), relvado (15,90 m²), escadas e zona técnica." },
    { file: "mapa-cozinha.pdf",
      en: "Kitchen layout", pt: "Mapa da cozinha",
      enText: "Plan, two elevations and the list of kitchen cabinets.",
      ptText: "Planta, dois alçados e lista de armários da cozinha." },
  ],

  /* The facts strip, in this order. Add or remove a row here and the page
     follows — each key just needs a matching label in i18n below
     ("area" -> factArea). A value is either a plain string, or an
     { en, pt } pair when the wording differs. null renders as "—".

     To add the energy certificate later:
         epc: "B",
     and factEpc: "Energy rating" / "Certificado energético" in i18n. */
  facts: {
    location: "Algés / Dafundo",
    bedrooms: "3 (1 suite)",
    bathrooms: "1 + suite",
    area: "150 m²",
  },

  /* Gallery. `room` must match a key in the `rooms` block of I18N below.
     Slugs match the files in media/ — see tools/build-media.py. */
  photos: [
    { slug: "01-pool", room: "outdoor",
      en: "Private pool", pt: "Piscina privativa" },
    { slug: "02-pool-garden", room: "outdoor",
      en: "Pool and lawn, on the upper level", pt: "Piscina e relvado, no nível superior" },
    { slug: "03-living-room", room: "living",
      en: "Living room", pt: "Sala de estar" },
    { slug: "04-living-room-wide", room: "living",
      en: "Living room, twin windows to the front", pt: "Sala de estar, com duas janelas frontais" },
    { slug: "05-living-room-tv", room: "living",
      en: "Television corner", pt: "Zona de televisão" },
    { slug: "06-living-dining", room: "living",
      en: "Living room through to the dining room", pt: "Sala de estar com passagem para a sala de jantar" },
    { slug: "07-dining-room", room: "living",
      en: "Dining room, open through to the kitchen", pt: "Sala de jantar, aberta para a cozinha" },
    { slug: "08-dining-table", room: "living",
      en: "Dining table, seats six", pt: "Mesa de jantar para seis pessoas" },
    { slug: "09-kitchen", room: "kitchen",
      en: "Fitted kitchen with marble splashback", pt: "Cozinha equipada com painel em mármore" },
    { slug: "10-kitchen-nook", room: "kitchen",
      en: "Kitchen, looking through to the patio", pt: "Cozinha, com passagem para o pátio" },
    { slug: "11-kitchen-lounge", room: "kitchen",
      en: "Sitting corner beside the kitchen", pt: "Zona de estar junto à cozinha" },
    { slug: "12-suite", room: "bedrooms",
      en: "The suite", pt: "A suite" },
    { slug: "13-suite-dressing", room: "bedrooms",
      en: "Fitted dressing area leading into the suite", pt: "Closet de acesso à suite" },
    { slug: "14-kids-bedroom", room: "bedrooms",
      en: "Second bedroom", pt: "Segundo quarto" },
    { slug: "15-kids-bedroom-patio", room: "bedrooms",
      en: "Second bedroom, with patio access", pt: "Segundo quarto, com acesso ao pátio" },
    { slug: "16-third-bedroom", room: "bedrooms",
      en: "Third bedroom, currently used as a playroom", pt: "Terceiro quarto, atualmente usado como sala de brincar" },
    { slug: "17-third-bedroom-wide", room: "bedrooms",
      en: "Third bedroom, opening onto the patio", pt: "Terceiro quarto, com saída para o pátio" },
    { slug: "18-patio", room: "outdoor",
      en: "Patio", pt: "Pátio" },
    { slug: "19-patio-dining", room: "outdoor",
      en: "Patio, outdoor dining", pt: "Pátio, refeições ao ar livre" },
    { slug: "20-hallway-kitchen", room: "interior",
      en: "Hallway through to the kitchen", pt: "Corredor de acesso à cozinha" },
    { slug: "21-hallway-shelving", room: "interior",
      en: "Hallway with built-in storage", pt: "Corredor com armários embutidos" },
    { slug: "22-hallway-entrance", room: "interior",
      en: "Entrance hall", pt: "Hall de entrada" },
    { slug: "23-storage-entrance", room: "utility",
      en: "Interior access to the storage room", pt: "Acesso interior à arrecadação" },
    { slug: "24-storage-room", room: "utility",
      en: "Storage room, with its own street entrance", pt: "Arrecadação, com entrada própria pela rua" },
    { slug: "25-storage-utility", room: "utility",
      en: "Storage room, opening onto the laundry", pt: "Arrecadação, com acesso à lavandaria" },
    { slug: "26-laundry", room: "utility",
      en: "Laundry, washing machine and tumble dryer", pt: "Lavandaria, máquina de lavar e de secar" },
    { slug: "27-laundry-sink", room: "utility",
      en: "Laundry, sink and worktop", pt: "Lavandaria, lava-loiça e bancada" },
  ],

  i18n: {
    en: {
      lang: "en",
      langName: "EN",
      title: "House in Dafundo — for long-term rent",
      metaDescription:
        "A renovated three-bedroom house with a private pool and patio in Algés/Dafundo, opposite the Aquário Vasco da Gama. For long-term rent.",

      brand: "House in Dafundo",
      navPhotos: "Photos",
      navVideo: "Video",
      navDetails: "Details",
      navContact: "Contact",

      heroKicker: "For long-term rent — Algés / Dafundo, Lisbon",
      heroTitle: "A family house with a pool, quietly tucked away",
      heroText:
        "Three bedrooms, one of them a suite. A living room and a separate dining room, a fitted kitchen, and a patio with a private pool. Renovated throughout, and standing directly opposite the Aquário Vasco da Gama.",
      heroCta: "See the photos",
      heroCtaSecondary: "Watch the video",

      factLocation: "Location",
      factBedrooms: "Bedrooms",
      factBathrooms: "Bathrooms",
      factArea: "Interior area",
      factRent: "Rent",

      galleryTitle: "The house, room by room",
      galleryText: "Tap any photo to open it full size.",
      photoCount: "photos",

      rooms: {
        all: "All",
        outdoor: "Patio & pool",
        living: "Living & dining",
        kitchen: "Kitchen",
        bedrooms: "Bedrooms",
        interior: "Hallways",
        utility: "Laundry & storage",
      },

      videoTitle: "Walk through the house",
      videoText:
        "A short tour, from the front door out to the pool and up to the extra plot above it.",
      videoPlay: "Play the video tour",
      videoFallback: "Watch on YouTube",

      detailsTitle: "What you get",
      detailsText:
        "The house has been fully renovated. Everything below is visible in the photos above, or in the video.",
      features: [
        "Directly opposite the Aquário Vasco da Gama, a short walk from the river",
        "Three bedrooms, one of them a suite with its own fitted dressing area",
        "A living room and a separate dining room, opening into one another",
        "Fitted kitchen — oven, induction hob, microwave, fridge-freezer and dishwasher",
        "A sitting corner off the kitchen, opening onto the patio",
        "A WC in addition to the suite's own bathroom",
        "Patio with room for a six-seat outdoor table, off the living rooms",
        "Private pool with a lawn on the level above the patio",
        "An extra plot higher up the garden — you can see it in the video",
        "Laundry and storage room with its own entrance from the street",
        "Washing machine and tumble dryer in the laundry",
        "Central heating in every room",
        "Built-in wardrobes and storage throughout, including the hallways",
        "Weekly pool maintenance and high-speed Wi-Fi, both included in the rent",
      ],
      detailsNote:
        "Long-term let, unfurnished — the furniture in the photos is not included. The floor plans are linked below. Get in touch for the exact address and a viewing.",

      contactTitle: "Arrange a viewing",
      contactText:
        "Send a message and I'll get back to you with the address, availability and a time to visit.",
      contactEmail: "Email",
      contactWhatsapp: "WhatsApp",
      contactEmailSubject: "House in Dafundo — viewing request",
      contactPlans: "Plans",
      contactPlansValue: "See the floor plans",
      plansPageTitle: "Floor plans — House in Dafundo",
      plansTitle: "Floor plans",
      plansText: "Drawings from the architecture project for the renovation, ground floor, scale 1:50. Each one opens as an A3 PDF.",
      plansView: "View",
      plansBack: "Back to the house",
      contactWhatsappMessage: "Hello! I saw the listing for the house in Dafundo and would like to arrange a viewing.",

      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
      footer: "Photographs of the house as it stands today.",
      switchLang: "Ver em português",
    },

    pt: {
      lang: "pt",
      langName: "PT",
      title: "Casa no Dafundo — arrendamento de longa duração",
      metaDescription:
        "Moradia renovada com três quartos, piscina privativa e pátio, em Algés/Dafundo, em frente ao Aquário Vasco da Gama. Para arrendamento de longa duração.",

      brand: "Casa no Dafundo",
      navPhotos: "Fotografias",
      navVideo: "Vídeo",
      navDetails: "Detalhes",
      navContact: "Contacto",

      heroKicker: "Arrendamento de longa duração — Algés / Dafundo, Lisboa",
      heroTitle: "Uma casa de família com piscina, resguardada e tranquila",
      heroText:
        "Três quartos, um deles suite. Sala de estar e sala de jantar independentes, cozinha equipada, e um pátio com piscina privativa. Totalmente renovada, mesmo em frente ao Aquário Vasco da Gama.",
      heroCta: "Ver as fotografias",
      heroCtaSecondary: "Ver o vídeo",

      factLocation: "Localização",
      factBedrooms: "Quartos",
      factBathrooms: "Casas de banho",
      factArea: "Área interior",
      factRent: "Renda",

      galleryTitle: "A casa, divisão a divisão",
      galleryText: "Toque em qualquer fotografia para a ver em tamanho real.",
      photoCount: "fotografias",

      rooms: {
        all: "Todas",
        outdoor: "Pátio e piscina",
        living: "Salas",
        kitchen: "Cozinha",
        bedrooms: "Quartos",
        interior: "Circulação",
        utility: "Lavandaria e arrumos",
      },

      videoTitle: "Visita guiada à casa",
      videoText:
        "Uma visita curta, da porta de entrada até à piscina e ao terreno extra que fica acima.",
      videoPlay: "Reproduzir o vídeo",
      videoFallback: "Ver no YouTube",

      detailsTitle: "O que a casa oferece",
      detailsText:
        "A casa foi totalmente renovada. Tudo o que se segue está visível nas fotografias acima, ou no vídeo.",
      features: [
        "Mesmo em frente ao Aquário Vasco da Gama, a poucos passos do rio",
        "Três quartos, um deles suite com closet próprio",
        "Sala de estar e sala de jantar independentes, comunicando entre si",
        "Cozinha equipada — forno, placa de indução, micro-ondas, combinado e máquina de lavar loiça",
        "Zona de estar junto à cozinha, com saída para o pátio",
        "Uma casa de banho além da casa de banho da suite",
        "Pátio com espaço para mesa de exterior de seis lugares, junto às salas",
        "Piscina privativa com relvado, no nível acima do pátio",
        "Terreno extra na parte de cima do jardim — visível no vídeo",
        "Lavandaria e arrecadação com entrada própria pela rua",
        "Máquina de lavar e de secar na lavandaria",
        "Aquecimento central em todas as divisões",
        "Armários e arrumação embutidos por toda a casa, incluindo corredores",
        "Manutenção semanal da piscina e Wi-Fi de alta velocidade, incluídos na renda",
      ],
      detailsNote:
        "Arrendamento de longa duração, não mobilada — a mobília das fotografias não está incluída. As plantas estão disponíveis mais abaixo. Contacte-me para receber a morada exata e marcar uma visita.",

      contactTitle: "Marcar uma visita",
      contactText:
        "Envie uma mensagem e eu respondo com a morada, a disponibilidade e uma hora para visitar.",
      contactEmail: "Email",
      contactWhatsapp: "WhatsApp",
      contactEmailSubject: "Casa no Dafundo — pedido de visita",
      contactPlans: "Plantas",
      contactPlansValue: "Ver as plantas da casa",
      plansPageTitle: "Plantas — Casa no Dafundo",
      plansTitle: "Plantas",
      plansText: "Desenhos do projeto de arquitetura da remodelação, piso 0, à escala 1/50. Cada um abre em PDF, formato A3.",
      plansView: "Ver",
      plansBack: "Voltar à casa",
      contactWhatsappMessage: "Olá! Vi o anúncio da casa no Dafundo e gostaria de marcar uma visita.",

      close: "Fechar",
      previous: "Fotografia anterior",
      next: "Fotografia seguinte",
      footer: "Fotografias da casa tal como se encontra hoje.",
      switchLang: "View in English",
    },
  },
};
