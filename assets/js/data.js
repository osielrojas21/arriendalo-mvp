window.ARRIENDALO_DATA = {
  categories: [
    "Herramientas",
    "Eventos",
    "Tecnologia",
    "Maquinaria liviana",
    "Camping"
  ],
  communes: [
    "Providencia",
    "Nunoa",
    "Santiago",
    "Puente Alto",
    "La Florida",
    "Las Condes",
    "Maipu"
  ],
  users: [
    {
      id: "u1",
      name: "Camila Rojas",
      role: "oferente",
      commune: "Nunoa",
      verified: true,
      rating: 4.9,
      completedRentals: 38,
      responseTime: "18 min",
      bio: "Arquitecta. Arriendo herramientas de obra menor y equipos que uso poco entre proyectos."
    },
    {
      id: "u2",
      name: "Diego Morales",
      role: "oferente",
      commune: "Providencia",
      verified: true,
      rating: 4.8,
      completedRentals: 24,
      responseTime: "32 min",
      bio: "Productor de eventos. Tengo equipos de audio, iluminacion y apoyo para activaciones pequenas."
    },
    {
      id: "u3",
      name: "Valentina Soto",
      role: "oferente",
      commune: "La Florida",
      verified: false,
      rating: 4.6,
      completedRentals: 11,
      responseTime: "1 h",
      bio: "Emprendedora. Arriendo tecnologia y accesorios para creadores de contenido."
    }
  ],
  products: [
    {
      id: "taladro-pro",
      ownerId: "u1",
      title: "Taladro percutor Bosch Pro",
      category: "Herramientas",
      commune: "Nunoa",
      priceDay: 8500,
      deposit: 25000,
      rating: 4.9,
      status: "Activo",
      trust: "Alta",
      image:
        "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80"
      ],
      description:
        "Taladro profesional con maletin, brocas para concreto y bateria revisada. Ideal para instalaciones, repisas y obra menor.",
      rules: [
        "Retiro con carnet visible",
        "Uso domestico u obra menor",
        "Devolucion limpia y con maletin completo"
      ],
      availability: "Disponible esta semana",
      nextAvailable: "2026-05-14"
    },
    {
      id: "hidrolavadora-karcher",
      ownerId: "u1",
      title: "Hidrolavadora Karcher K3",
      category: "Herramientas",
      commune: "Nunoa",
      priceDay: 12000,
      deposit: 35000,
      rating: 4.7,
      status: "Activo",
      trust: "Alta",
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80"
      ],
      description:
        "Hidrolavadora compacta para terrazas, autos, fachadas y patios. Incluye lanza y manguera.",
      rules: [
        "No usar con agua caliente",
        "Revisar accesorios al retiro",
        "Garantia reembolsable al devolver"
      ],
      availability: "Disponible desde manana",
      nextAvailable: "2026-05-15"
    },
    {
      id: "parlante-jbl",
      ownerId: "u2",
      title: "Parlante JBL PartyBox",
      category: "Eventos",
      commune: "Providencia",
      priceDay: 22000,
      deposit: 60000,
      rating: 4.8,
      status: "Activo",
      trust: "Alta",
      image:
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80"
      ],
      description:
        "Parlante potente para cumpleanos, reuniones y eventos chicos. Bateria de larga duracion y entrada microfono.",
      rules: [
        "No exponer a lluvia",
        "Se entrega con cargador",
        "Coordinar retiro con 24 horas"
      ],
      availability: "Quedan 3 dias libres",
      nextAvailable: "2026-05-16"
    },
    {
      id: "proyector-epson",
      ownerId: "u3",
      title: "Proyector Epson Full HD",
      category: "Tecnologia",
      commune: "La Florida",
      priceDay: 18000,
      deposit: 50000,
      rating: 4.6,
      status: "Revision",
      trust: "Media",
      image:
        "https://images.unsplash.com/photo-1601944177325-f8867652837f?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1601944177325-f8867652837f?auto=format&fit=crop&w=1200&q=80"
      ],
      description:
        "Proyector para presentaciones, clases y cine en casa. Incluye HDMI, bolso y tripode basico.",
      rules: [
        "No mover encendido",
        "Devolver con cables",
        "Probar al recibir"
      ],
      availability: "Disponible previa aprobacion",
      nextAvailable: "2026-05-17"
    },
    {
      id: "sierra-circular",
      ownerId: "u1",
      title: "Sierra circular Makita",
      category: "Herramientas",
      commune: "Puente Alto",
      priceDay: 15000,
      deposit: 45000,
      rating: 4.9,
      status: "Activo",
      trust: "Alta",
      image:
        "https://images.unsplash.com/photo-1616712134411-6b6ae89bc3ba?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1616712134411-6b6ae89bc3ba?auto=format&fit=crop&w=1200&q=80"
      ],
      description:
        "Sierra circular con disco para madera. Recomendada para usuarios con experiencia.",
      rules: [
        "Uso con lentes y guantes",
        "No se arrienda a menores",
        "Entregar sin aserrin acumulado"
      ],
      availability: "Disponible hoy",
      nextAvailable: "2026-05-13"
    },
    {
      id: "carpa-familiar",
      ownerId: "u3",
      title: "Carpa familiar 6 personas",
      category: "Camping",
      commune: "Maipu",
      priceDay: 10000,
      deposit: 30000,
      rating: 4.5,
      status: "Activo",
      trust: "Media",
      image:
        "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1200&q=80"
      ],
      description:
        "Carpa amplia para camping de fin de semana. Incluye bolso, estacas y cubretecho.",
      rules: [
        "Devolver seca",
        "No cocinar dentro",
        "Revisar estacas al retiro"
      ],
      availability: "Disponible fines de semana",
      nextAvailable: "2026-05-18"
    }
  ],
  requests: [
    {
      id: "r-1001",
      productId: "taladro-pro",
      requesterName: "Ignacio Perez",
      phone: "+569 8123 4412",
      startDate: "2026-05-14",
      endDate: "2026-05-15",
      status: "Aceptada",
      total: 17000,
      channel: "WhatsApp asistido",
      createdAt: "2026-05-13"
    },
    {
      id: "r-1002",
      productId: "parlante-jbl",
      requesterName: "Francisca Munoz",
      phone: "+569 7432 1120",
      startDate: "2026-05-18",
      endDate: "2026-05-19",
      status: "Pendiente",
      total: 44000,
      channel: "Solicitud web",
      createdAt: "2026-05-13"
    },
    {
      id: "r-1003",
      productId: "hidrolavadora-karcher",
      requesterName: "Javiera Lagos",
      phone: "+569 6123 0901",
      startDate: "2026-05-20",
      endDate: "2026-05-20",
      status: "Coordinacion",
      total: 12000,
      channel: "WhatsApp asistido",
      createdAt: "2026-05-12"
    }
  ]
};
