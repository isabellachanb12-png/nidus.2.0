import { Student } from '../models/Student';
import { Place } from '../models/Place';
import { ForumPost, Mentor } from '../models/Community';
import { AlertItem } from '../models/Alert';
import { GuideItem } from '../models/Guide';

// In-Memory Database store with rich seed data for Mérida, Yucatán
class StorageDB {
  private students: Student[] = [
    {
      id: 'std-1',
      firstName: 'Mateo',
      lastName: 'González',
      age: 21,
      phone: '9991234567',
      university: 'Universidad Autónoma de Yucatán (UADY)',
      degree: 'Ingeniería en Sistemas / Computación',
      email: 'mateo.gonzalez@alumnos.uady.mx',
      createdAt: new Date().toISOString()
    }
  ];

  private places: Place[] = [
    {
      id: 'plc-1',
      name: 'Paseo de Montejo & Monumento a la Patria',
      category: 'tourist',
      description: 'Avenida icónica de Mérida repleta de casonas neoclásicas, arboledas frondosas, cafeterías y el majestuoso Monumento a la Patria tallado por Rómulo Rozo.',
      address: 'Paseo de Montejo x 45 y 47, Centro, Mérida, Yucatán',
      openingHours: 'Abierto 24 horas (BiciRuta los domingos 8:00 - 12:30)',
      lat: 20.9856,
      lng: -89.6178,
      rating: 4.9,
      reviewsCount: 1420,
      image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: 'Descuentos en rentas de bicicletas y cafeterías sobre Montejo presentando credencial vigente.'
      },
      features: ['Aire libre', 'Fotogénico', 'BiciRuta Dominguera', 'Pet-friendly']
    },
    {
      id: 'plc-2',
      name: 'Mercado de Santiago & Taquería La Lupita',
      category: 'restaurant',
      description: 'El corazón gastronómico tradicional para estudiantes. Los mejores tacos de cochinita pibil, lechón al horno y panuchos tradicionales a precios super accesibles.',
      address: 'Calle 57 x 70 y 72, Barrio de Santiago, Centro, Mérida',
      openingHours: 'Lunes a Domingo: 6:00 AM - 3:00 PM',
      lat: 20.9691,
      lng: -89.6292,
      rating: 4.8,
      reviewsCount: 890,
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: 'Combos de 3 panuchos + agua de chaya por $65 MXN para estudiantes.'
      },
      features: ['Económico', 'Comida Yucateca Auténtica', 'Rápido', 'Cerca de Campus UADY Centro']
    },
    {
      id: 'plc-3',
      name: 'Manifesto Café (Sucursal Montejo)',
      category: 'cafe',
      description: 'Café de especialidad mexicano ideal para estudiar, hacer trabajos en equipo y concentrarse. Wi-Fi de alta velocidad, enchufes y ambiente universitario tranquilo.',
      address: 'Calle 18 #201 x 23 y 25, García Ginerés / Montejo, Mérida',
      openingHours: 'Lunes a Sábado: 7:30 AM - 9:30 PM | Domingo: 8:00 AM - 8:00 PM',
      lat: 20.9842,
      lng: -89.6190,
      rating: 4.7,
      reviewsCount: 450,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: '15% de descuento en café americano y espresso con credencial de estudiante.'
      },
      features: ['Wi-Fi Rápido', 'Enchufes', 'Estudio en Equipo', 'Aire Acondicionado']
    },
    {
      id: 'plc-4',
      name: 'Gran Museo del Mundo Maya de Mérida',
      category: 'museum',
      description: 'Espacio cultural interactivo con más de 1,100 piezas arqueológicas de la civilización maya. Arquitectura moderna espectacular y salas climatizadas.',
      address: 'Calle 60 #299 E x 2-A, Revolución, Mérida (Junto al Centro de Convenciones Siglo XXI)',
      openingHours: 'Miércoles a Lunes: 9:00 AM - 5:00 PM (Cerrado Martes)',
      lat: 21.0345,
      lng: -89.6289,
      rating: 4.8,
      reviewsCount: 2310,
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: 'Entrada GRATIS para estudiantes nacionales con credencial vigente.'
      },
      features: ['Entrada Gratis', 'Aire Acondicionado', 'Interactivo', 'Cerca de Anáhuac & Tec']
    },
    {
      id: 'plc-5',
      name: 'Parque de Las Américas',
      category: 'park',
      description: 'Espacio verde emblemático en la colonia García Ginerés. Cuenta con concha acústica, biblioteca colonial, zona de esquites y marquesitas deliciosas por las noches.',
      address: 'Calle 20 x 19 y 21, García Ginerés, Mérida',
      openingHours: 'Abierto 24 horas (Puestos de marquesitas 6:00 PM - 11:30 PM)',
      lat: 20.9818,
      lng: -89.6341,
      rating: 4.9,
      reviewsCount: 1780,
      image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: false,
        details: 'Precios populares en antojitos nocturnos.'
      },
      features: ['Marquesitas', 'Tranquilo', 'Caminata Nocturna', 'WiFi Público']
    },
    {
      id: 'plc-6',
      name: 'Plaza Altabrisa & Cinépolis',
      category: 'mall',
      description: 'Centro comercial moderno en el norte de la ciudad. Tiendas de ropa, salas de cine VIP, zona de comidas climatizada y supermercados.',
      address: 'Calle 7 #451 x 20 y 22, Altabrisa, Mérida',
      openingHours: 'Lunes a Domingo: 10:00 AM - 10:00 PM',
      lat: 21.0152,
      lng: -89.5855,
      rating: 4.6,
      reviewsCount: 3100,
      image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: 'Miércoles estudiantil en Cinépolis (2x1 presentando credencial escolar).'
      },
      features: ['Cine', 'Restaurantes', 'Aire Acondicionado', 'Conexión Va-y-Ven']
    }
  ];

  private forumPosts: ForumPost[] = [
    {
      id: 'post-1',
      authorName: 'Camila Torres',
      authorUniversity: 'Universidad Anáhuac Mayab',
      authorDegree: 'Arquitectura',
      category: 'housing',
      title: '¿Alguien busca roomie cerca de Temozón Norte / Altabrisa?',
      content: '¡Hola a todos! Llegué este semestre desde Puebla. Estoy rentando un departamento de 2 recámaras totalmente amueblado y equipado con aire acondicionado en Temozón. La renta es de $4,500 MXN por persona ya con servicios incluidos. ¡Mándenme mensaje si están interesados!',
      likes: 18,
      comments: [
        {
          id: 'c-1',
          authorName: 'Rodrigo Pech',
          authorUniversity: 'UADY',
          content: '¿Incluye internet de fibra óptica? Me interesa mucho para las entregas de proyectos.',
          createdAt: 'Hace 2 horas'
        },
        {
          id: 'c-2',
          authorName: 'Camila Torres',
          authorUniversity: 'Anáhuac Mayab',
          content: '¡Sí! Totalmente, internet de 300 Mbps y espacio de estacionamiento.',
          createdAt: 'Hace 1 hora'
        }
      ],
      createdAt: '2026-08-04T18:30:00Z'
    },
    {
      id: 'post-2',
      authorName: 'Santiago Méndez',
      authorUniversity: 'Universidad Autónoma de Yucatán (UADY)',
      authorDegree: 'Medicina',
      category: 'transport',
      title: 'Guía práctica: ¿Cómo usar la tarjeta Va-y-Ven Estudiantil?',
      content: 'Para los nuevos foráneos: No paguen la tarifa general de $12 MXN. Vayan a los módulos de credencialización en la Plaza Fiesta o Paseo Montejo con su constancia de estudios vigente y CURP. Con la tarifa estudiantil el pasaje cuesta solo $5 MXN.',
      likes: 42,
      comments: [
        {
          id: 'c-3',
          authorName: 'Valeria Ríos',
          authorUniversity: 'Universidad Marista',
          content: '¡Súper buen tip! También recuerden que los transbordos en los primeros 120 min tienen 50% de descuento.',
          createdAt: 'Hace 4 horas'
        }
      ],
      createdAt: '2026-08-03T10:15:00Z'
    },
    {
      id: 'post-3',
      authorName: 'Fernanda López',
      authorUniversity: 'Instituto Tecnológico de Mérida (ITM)',
      authorDegree: 'Ingeniería Industrial',
      category: 'qa',
      title: '¿Dónde comprar verduras y despensa económica sin gastar tanto?',
      content: 'Llevo 2 semanas en Mérida y el supermercado del norte sale algo caro. ¿Recomiendan ir al Mercado Lucas de Gálvez en el centro? ¿Es seguro ir en la mañana?',
      likes: 15,
      comments: [
        {
          id: 'c-4',
          authorName: 'Carlos May',
          authorUniversity: 'UADY',
          content: '100% recomendable de 7 am a 12 pm. Consigues frutas frescas y aguacate local a un tercio del precio del super.',
          createdAt: 'Hace 5 horas'
        }
      ],
      createdAt: '2026-08-02T14:20:00Z'
    }
  ];

  private mentors: Mentor[] = [
    {
      id: 'men-1',
      name: 'Sofía Escalante',
      university: 'Universidad Autónoma de Yucatán (UADY)',
      degree: 'Derecho y Ciencias Jurídicas',
      semester: '7mo Semestre',
      hometown: 'Veracruz, Ver.',
      bio: 'Llevo 3 años viviendo en Mérida. Te ayudo a ubicar rutas de transporte hacia Campus Ciencias Sociales, trámites de arrendamiento y mejores zonas seguras.',
      contactEmail: 'sofia.escalante@alumnos.uady.mx',
      topics: ['Alojamiento Seguro', 'Rutas Va-y-Ven', 'Trámites UADY', 'Adaptación Cultural'],
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: 4.95
    },
    {
      id: 'men-2',
      name: 'Diego Morales',
      university: 'Universidad Anáhuac Mayab',
      degree: 'Ingeniería en Sistemas',
      semester: '5to Semestre',
      hometown: 'Tabasco',
      bio: 'Apasionado del código y la gastronomía yucateca. Mentor de integración para estudiantes de ingeniería foráneos en el norte de Mérida.',
      contactEmail: 'diego.morales@anahuac.mx',
      topics: ['Renta de Autos/Transporte', 'Tutoría de Programación', 'Lugares de Estudio', 'Vida Nocturna Segura'],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      rating: 4.88
    },
    {
      id: 'men-3',
      name: 'Andrea Villanueva',
      university: 'Universidad Marista de Mérida',
      degree: 'Medicina Cirujano',
      semester: '6to Semestre',
      hometown: 'Chiapas',
      bio: 'Foránea con 3 años de experiencia balancing guardias médicas y adaptación al clima cálido de la península. ¡Feliz de guiarte!',
      contactEmail: 'andrea.villanueva@marista.edu.mx',
      topics: ['Estudio de Medicina', 'Gestión de Presupuesto', 'Clima y Calor', 'Salud y Farmacias'],
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      rating: 5.0
    }
  ];

  private alerts: AlertItem[] = [
    {
      id: 'alt-1',
      title: 'Descuento Estudiantil Va-y-Ven: Módulos de Credencialización Activos',
      description: 'Recuerda tramitar o renovar tu tarjeta inteligente de transporte público. Tarifa con descuento de $5.00 MXN para todos los universitarios con constancia de estudios.',
      category: 'transport',
      level: 'urgent',
      date: '5 de Agosto, 2026',
      source: 'Agencia de Transporte de Yucatán (ATY)',
      badgeText: 'Importante Transporte'
    },
    {
      id: 'alt-2',
      title: 'Aviso de Temperatura Alta: Recomendaciones de Hidratación',
      description: 'Se proyectan temperaturas de hasta 37°C en la zona metropolitana de Mérida. Se recomienda mantener hidratación constante y usar bloqueador solar entre 11:00 AM y 4:00 PM.',
      category: 'safety',
      level: 'warning',
      date: '5 de Agosto, 2026',
      source: 'Protección Civil Yucatán',
      badgeText: 'Alerta Clima'
    },
    {
      id: 'alt-3',
      title: 'Feria Universitaria de Bienvenida a Foráneos 2026',
      description: 'Evento de integración intercomunitaria en el Parque de la Alegría con música en vivo, stands de gastronomía local y bolsas de trabajo estudiantil.',
      category: 'university',
      level: 'info',
      date: '8 de Agosto, 2026',
      source: 'Comité Interuniversitario Mérida',
      badgeText: 'Evento Estudiantil'
    }
  ];

  private guides: GuideItem[] = [
    {
      id: 'gd-1',
      title: 'Guía Definitiva de Transporte Público: Sistema Va-y-Ven',
      category: 'transport',
      summary: 'Aprende a moverte por Mérida con aire acondicionado, Wi-Fi gratis y tarifa preferencial para estudiantes.',
      content: `
        El sistema **Va-y-Ven** ha transformado la movilidad urbana en Mérida:
        
        - **Tarifa Estudiantil**: $5.00 MXN (requiere Tarjeta Inteligente Amarilla/Azul).
        - **Transbordos**: El 1er transbordo cuesta el 50% ($2.50 MXN) y el 2do transbordo es **GRATIS** dentro de los primeros 120 minutos.
        - **Ruta Periférico**: Circula en ambos sentidos por todo el anillo periférico con paradas en facultades y centros comerciales.
        - **Circuito Metropolitano & Noctambus**: Servicio continuo de noche (Jueves a Domingo 11:00 PM - 5:00 AM) conectando zonas universitarias con el centro.
        - **App Móvil**: Descarga la App Va-y-Ven para rastrear en tiempo real el bus por GPS.
      `,
      highlights: ['Tarifa $5 MXN', 'App GPS Tiempo Real', 'Noctambus Fines de Semana', 'Climatizados con USB'],
      readTime: '4 min de lectura',
      iconName: 'Bus'
    },
    {
      id: 'gd-2',
      title: 'Presupuesto Promedio Mensual para Estudiante Foráneo',
      category: 'costs',
      summary: 'Desglose claro de gastos estimados de renta, alimentos, servicios y entretenimiento para organizar tus finanzas.',
      content: `
        Estimado mensual promedio en Mérida (compartiendo depa con roomie):
        
        - **Renta (habitación amueblada en departamento compartido)**: $3,500 - $5,500 MXN
        - **Servicios (Luz/AC, Agua, Internet 300MB)**: $600 - $1,100 MXN (¡Ojo con el aire acondicionado!)
        - **Despensa & Alimentación**: $2,500 - $3,800 MXN
        - **Transporte Público**: $400 - $700 MXN
        - **Entretenimiento & Salidas**: $1,000 - $1,800 MXN
        
        **Presupuesto Total Estimado**: ~$8,000 a $12,500 MXN / mes.
      `,
      highlights: ['Tip Luz: Usa el AC en modo ECO a 24°C', 'Mérida es de las ciudades más seguras y accesibles de México'],
      readTime: '5 min de lectura',
      iconName: 'DollarSign'
    },
    {
      id: 'gd-3',
      title: 'Comer Bueno, Bonito y Barato cerca de tu Campus',
      category: 'food',
      summary: 'Las mejores fondas, mercados locales y cocinas económicas frecuentadas por universitarios.',
      content: `
        Donde comen los locales y estudiantes con presupuesto ajustado:
        
        1. **Mercado de Santiago (Centro)**: Lechonería y cochinita tradicional ($18-$25 por taco).
        2. **Cocinas Económicas de Cordemex (Norte)**: Menú completo con sopa, plato fuerte, agua fresca y tortillas por $75 MXN.
        3. **Mercado Lucas de Gálvez (Centro)**: Frutas tropicales (mamey, chaya, mango) a precios de mayorista.
        4. **Loncherías frente a Facultades UADY / ITM**: Salbutes, panuchos y empanadas de queso de bola.
      `,
      highlights: ['Menús Ejecutivos desde $70 MXN', 'Probar el agua de Chaya con Limón', 'Panuchos en Mercado de Santiago'],
      readTime: '3 min de lectura',
      iconName: 'Utensils'
    },
    {
      id: 'gd-4',
      title: 'Diccionario de Mayanismos y Expresiones Yucatecas',
      category: 'settling',
      summary: 'Para que entiendas a tus compañeros y profesores desde el primer día de clases.',
      content: `
        Palabras clave del día a día en Mérida:
        
        - **Buscar**: En Yucatán significa "encontrar". (*Ej: "No busco mis llaves"*).
        - **Prestar**: Significa "pedir prestado" (*Ej: "Prestame tu pluma"*).
        - **Bomba**: Poema satírico y divertido recitado durante jaranas o reuniones.
        - **Chuchuluco**: Chichón o protuberancia en la cabeza.
        - **Huaya**: Fruta agridulce típica de la región que se come con sal y chile.
        - **Hacerlo Chevere / Chuch**: Algo tierno, consentido o agradable.
        - **Negociado**: Objeto o aparato del que no recuerdas el nombre específico.
      `,
      highlights: ['Integración Cultural rápida', 'Impresiona a tus amigos locales', 'Diversión garantizada'],
      readTime: '3 min de lectura',
      iconName: 'BookOpen'
    }
  ];

  // Helper Methods
  public getStudents(): Student[] {
    return this.students;
  }

  public addStudent(studentData: Omit<Student, 'id' | 'createdAt'>): Student {
    const newStudent: Student = {
      ...studentData,
      id: `std-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.students.unshift(newStudent);
    return newStudent;
  }

  public getLatestStudent(): Student | null {
    return this.students[0] || null;
  }

  public getPlaces(category?: string): Place[] {
    if (!category || category === 'all') return this.places;
    return this.places.filter(p => p.category === category);
  }

  public addPlaceReview(placeId: string, review: { userName: string; rating: number; comment: string }): Place | null {
    const place = this.places.find(p => p.id === placeId);
    if (!place) return null;
    if (!place.reviews) place.reviews = [];
    
    const newReview = {
      id: `rev-${Date.now()}`,
      ...review,
      date: 'Hoy'
    };
    place.reviews.unshift(newReview);
    place.reviewsCount += 1;
    // recalculate rating
    const totalRating = place.reviews.reduce((sum, r) => sum + r.rating, place.rating * (place.reviewsCount - 1));
    place.rating = parseFloat((totalRating / place.reviewsCount).toFixed(1));
    return place;
  }

  public getForumPosts(): ForumPost[] {
    return this.forumPosts;
  }

  public addForumPost(postData: { authorName: string; authorUniversity: string; category: ForumPost['category']; title: string; content: string }): ForumPost {
    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      ...postData,
      likes: 1,
      comments: [],
      createdAt: new Date().toISOString()
    };
    this.forumPosts.unshift(newPost);
    return newPost;
  }

  public addPostComment(postId: string, comment: { authorName: string; authorUniversity: string; content: string }): ForumPost | null {
    const post = this.forumPosts.find(p => p.id === postId);
    if (!post) return null;
    const newComment = {
      id: `c-${Date.now()}`,
      ...comment,
      createdAt: 'Hace un momento'
    };
    post.comments.push(newComment);
    return post;
  }

  public getMentors(): Mentor[] {
    return this.mentors;
  }

  public getAlerts(): AlertItem[] {
    return this.alerts;
  }

  public getGuides(): GuideItem[] {
    return this.guides;
  }
}

// Singleton storage instance
export const db = new StorageDB();
