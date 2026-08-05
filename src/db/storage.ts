import { Student } from '../models/Student';
import { Place, PlaceInterest, BudgetLevel, SecurityLevel } from '../models/Place';
import { ForumPost, Mentor, CommunityGroup } from '../models/Community';
import { StudentActivity, CreateActivityInput } from '../models/Activity';
import { AppNotification } from '../models/Notification';
import { AlertItem } from '../models/Alert';
import { GuideItem } from '../models/Guide';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

// In-Memory Database store with rich seed data for Nidus (Mérida, Yucatán)
class StorageDB {
  private credentials = new Map<string, string>();
  private sessions = new Map<string, string>();
  
  private students: Student[] = [
    {
      id: 'std-1',
      firstName: 'Mateo',
      lastName: 'González',
      age: 21,
      dateOfBirth: '2005-01-01',
      cityOfOrigin: 'Mérida',
      university: 'Universidad Autónoma de Yucatán (UADY)',
      degree: 'Ingeniería en Sistemas / Computación',
      email: 'mateo.gonzalez@alumnos.uady.mx',
      interests: ['Tecnología', 'Deportes', 'Comunidad'],
      preferences: ['Comida económica', 'Wi-Fi rápido', 'Modo Seguro'],
      createdAt: new Date().toISOString()
    }
  ];

  private places: Place[] = [
    {
      id: 'plc-1',
      name: 'Paseo de Montejo & Monumento a la Patria',
      category: 'tourist',
      interest: 'culture',
      budget: 'medium',
      securityLevel: 'high',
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
      interest: 'food',
      budget: 'low',
      securityLevel: 'high',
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
      interest: 'study',
      budget: 'medium',
      securityLevel: 'high',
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
      interest: 'culture',
      budget: 'low',
      securityLevel: 'high',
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
      interest: 'nature',
      budget: 'low',
      securityLevel: 'high',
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
      interest: 'shopping',
      budget: 'medium',
      securityLevel: 'high',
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
    },
    {
      id: 'plc-7',
      name: 'La Negrita Cantina & Foro Cultural',
      category: 'restaurant',
      interest: 'nightlife',
      budget: 'medium',
      securityLevel: 'high',
      description: 'Cantina tradicional alegre en el centro histórico con música de salsa en vivo, botanas y ambiente universitario festivo.',
      address: 'Calle 62 x 49, Centro Histórico, Mérida',
      openingHours: 'Martes a Domingo: 12:00 PM - 10:00 PM',
      lat: 20.9734,
      lng: -89.6235,
      rating: 4.7,
      reviewsCount: 1650,
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: '2x1 en refrescos artesanales y botanas de cortesía.'
      },
      features: ['Música en Vivo', 'Salsa', 'Ambiente Festivo', 'Centro Histórico']
    },
    {
      id: 'plc-8',
      name: 'Cenote San Ignacio & Ecoparque',
      category: 'park',
      interest: 'sports',
      budget: 'high',
      securityLevel: 'high',
      description: 'Cenote subterráneo iluminado de aguas cristalinas calidas. Ideal para nadar, snorkel y pasar un día de aventura natural al aire libre.',
      address: 'Carretera Mérida - Campeche Km 15, Chocholá / Mérida',
      openingHours: 'Lunes a Domingo: 9:00 AM - 6:00 PM',
      lat: 20.7511,
      lng: -89.8242,
      rating: 4.9,
      reviewsCount: 940,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      studentDiscount: {
        available: true,
        details: '25% de descuento en paquete pasadía con credencial de universidad.'
      },
      features: ['Nado en Cenote', 'Snorkel', 'Naturaleza', 'Eco-turismo']
    }
  ];

  private activities: StudentActivity[] = [
    {
      id: 'act-1',
      title: 'Torneo Interuniversitario de Pádel & Vóley',
      description: 'Nos reunimos estudiantes de UADY, Anáhuac y Modelo para partidos amistosos de pádel y vóley de playa. ¡Inscríbete o ven a echar porras!',
      category: 'deportes',
      organizerId: 'std-1',
      organizerName: 'Mateo González',
      organizerUniversity: 'UADY',
      date: '2026-08-15',
      time: '17:00',
      location: 'Canchas Padel Pro Altabrisa',
      maxSpots: 12,
      joinedStudentIds: ['std-1', 'std-2', 'std-3', 'std-4'],
      status: 'open',
      createdAt: new Date().toISOString()
    },
    {
      id: 'act-2',
      title: 'Noche de Juegos de Mesa y Cerveza Artesanal',
      description: 'Tarde relajada para conocer nuevos amigos en el centro. Traemos Catan, Codenames, Uno y Mario Kart en Switch.',
      category: 'social',
      organizerId: 'std-2',
      organizerName: 'Camila Torres',
      organizerUniversity: 'Anáhuac Mayab',
      date: '2026-08-12',
      time: '19:30',
      location: 'Parque de Santa Lucía (Terraza Café)',
      maxSpots: 8,
      joinedStudentIds: ['std-2', 'std-5', 'std-6', 'std-7', 'std-8', 'std-9', 'std-10', 'std-11'],
      status: 'full',
      createdAt: new Date().toISOString()
    },
    {
      id: 'act-3',
      title: 'Caminata Fotográfica & Atardecer en Progreso',
      description: 'Tomaremos el autobús Va-y-Ven hacia el Malecón de Progreso para tomar fotos del atardecer, cenar marquesitas y caminar por el muelle.',
      category: 'cultural',
      organizerId: 'std-3',
      organizerName: 'Rodrigo Pech',
      organizerUniversity: 'Universidad Modelo',
      date: '2026-08-18',
      time: '16:00',
      location: 'Paradero Va-y-Ven AutoProgreso x Centro',
      maxSpots: 15,
      joinedStudentIds: ['std-3', 'std-1', 'std-6'],
      status: 'open',
      createdAt: new Date().toISOString()
    }
  ];

  private communityGroups: CommunityGroup[] = [
    {
      id: 'grp-int-1',
      name: 'Deportes, Cenotes & Senderismo',
      type: 'interest',
      description: 'Para amantes del ejercicio, nado en cenotes fin de semana, carreras 5k en Paseo de Montejo y torneos de fútbol/pádel.',
      category: 'sports',
      iconName: 'Trophy',
      bannerGradient: 'from-amber-500 to-orange-600',
      memberCount: 142,
      members: ['std-1', 'std-3', 'std-4'],
      tags: ['Cenotes', 'Pádel', 'BiciRuta', 'Fútbol']
    },
    {
      id: 'grp-int-2',
      name: 'Gaming & Esports Mérida',
      type: 'interest',
      description: 'Comunidad de videojugadores universitarios: Valorant, League of Legends, Smash Bros, FIFA y torneos presenciales.',
      category: 'gaming',
      iconName: 'Gamepad2',
      bannerGradient: 'from-indigo-600 to-purple-700',
      memberCount: 98,
      members: ['std-1', 'std-2'],
      tags: ['Valorant', 'Smash', 'LoL', 'Console']
    },
    {
      id: 'grp-int-3',
      name: 'Foodies & Ruta de la Cochinita',
      type: 'interest',
      description: 'Descubrimos los mejores puestos de tacos, marquesitas, panuchos y restaurantes económicos recomendados por estudiantes.',
      category: 'food',
      iconName: 'Utensils',
      bannerGradient: 'from-emerald-500 to-teal-700',
      memberCount: 215,
      members: ['std-1', 'std-2', 'std-3'],
      tags: ['Cochinita', 'Panuchos', 'Marquesitas', 'Cafés']
    },
    {
      id: 'grp-int-4',
      name: 'Fotografía & Arte Urbano Yucateco',
      type: 'interest',
      description: 'Sesiones de fotos en fachadas históricas de Mérida, murales de arte urbano, playas y edición digital.',
      category: 'photography',
      iconName: 'Camera',
      bannerGradient: 'from-rose-500 to-pink-600',
      memberCount: 84,
      members: ['std-3'],
      tags: ['FotoUrbana', 'Lightroom', 'Atardeceres', 'Arquitectura']
    },
    {
      id: 'grp-int-5',
      name: 'Emprendedores & Startups Universitarias',
      type: 'interest',
      description: 'Red de contactos, incubadoras, proyectos de tecnología, negocios locales e ideas de emprendimiento estudiantil.',
      category: 'entrepreneurship',
      iconName: 'Rocket',
      bannerGradient: 'from-blue-600 to-cyan-600',
      memberCount: 110,
      members: ['std-1', 'std-2'],
      tags: ['Startups', 'Networking', 'Tech', 'Finanzas']
    },
    // University communities
    {
      id: 'grp-uni-1',
      name: 'Comunidad UADY',
      type: 'university',
      description: 'Estudiantes de todas las facultades de la Universidad Autónoma de Yucatán (FIEY, FEUADY, Medicina, Odontología, Arquitectura).',
      category: 'university',
      iconName: 'GraduationCap',
      bannerGradient: 'from-blue-900 to-indigo-950',
      universityCode: 'UADY',
      memberCount: 450,
      members: ['std-1'],
      tags: ['UADY', 'CampusIngenieria', 'CampusSociales', 'FEUADY']
    },
    {
      id: 'grp-uni-2',
      name: 'Anáhuac Mayab Network',
      type: 'university',
      description: 'Espacio oficial de interacción para alumnos de la Universidad Anáhuac Mayab en Mérida.',
      category: 'university',
      iconName: 'GraduationCap',
      bannerGradient: 'from-orange-600 to-amber-700',
      universityCode: 'Anáhuac Mayab',
      memberCount: 320,
      members: ['std-2'],
      tags: ['Anahuac', 'Mayab', 'Leones']
    },
    {
      id: 'grp-uni-3',
      name: 'Comunidad Marista Mérida',
      type: 'university',
      description: 'Red de vinculación para estudiantes de la Universidad Marista de Mérida.',
      category: 'university',
      iconName: 'GraduationCap',
      bannerGradient: 'from-blue-700 to-sky-800',
      universityCode: 'Marista',
      memberCount: 210,
      members: [],
      tags: ['Marista', 'Venados', 'Mérida']
    },
    {
      id: 'grp-uni-4',
      name: 'Universidad Modelo Mérida',
      type: 'university',
      description: 'Estudiantes de diseño, ingeniería, derecho y humanidades de la Universidad Modelo.',
      category: 'university',
      iconName: 'GraduationCap',
      bannerGradient: 'from-emerald-700 to-teal-900',
      universityCode: 'Universidad Modelo',
      memberCount: 180,
      members: ['std-3'],
      tags: ['Modelo', 'Modelistas']
    }
  ];

  private notifications: AppNotification[] = [
    {
      id: 'notif-1',
      title: '¡Bienvenido a Nidus!',
      content: 'Tu plataforma integral estudiantil para descubrir Mérida, unirte a comunidades y sentirte seguro en la ciudad.',
      category: 'system',
      timestamp: 'Hace 1 hora',
      read: false,
      badgeText: 'Importante'
    },
    {
      id: 'notif-2',
      title: 'Nueva actividad agregada',
      content: 'Mateo creó la actividad "Torneo Interuniversitario de Pádel & Vóley". ¡Quedan 8 lugares disponibles!',
      category: 'activity',
      timestamp: 'Hace 3 horas',
      read: false,
      link: '/discover'
    },
    {
      id: 'notif-3',
      title: 'Aviso Modo Seguro Mérida',
      content: 'Sistema Va-y-Ven con rutas nocturnas activas de 11:00 PM a 5:00 AM en Paseo de Montejo y Circuito Metropolitano.',
      category: 'safety',
      timestamp: 'Ayer',
      read: true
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
          authorUniversity: 'Universidad Modelo',
          content: '¡Hola Camila! Me interesa mucho, te mandé mensaje directo por la comunidad.',
          createdAt: 'Hace 2 horas'
        }
      ],
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      tags: ['Roomie', 'Renta', 'Temozón']
    },
    {
      id: 'post-2',
      authorName: 'Mateo González',
      authorUniversity: 'UADY',
      authorDegree: 'Ingeniería en Sistemas',
      category: 'academics',
      title: 'Grupo de estudio para Algoritmos y Estructuras de Datos',
      content: 'Estamos armando asesorías entre pares todos los jueves a las 4:00 PM en la biblioteca de CCBA / Manifesto Café. Si alguien quiere unirse para repasar Java / TypeScript, son bienvenidos.',
      likes: 12,
      comments: [],
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      tags: ['Estudio', 'Sistemas', 'UADY']
    }
  ];

  private mentors: Mentor[] = [
    {
      id: 'mnt-1',
      name: 'Sofía Mendiburu',
      university: 'UADY',
      degree: 'Derecho',
      semester: '7mo Semestre',
      hometown: 'Mérida',
      bio: 'Oriunda de Mérida. Te ayudo a encontrar la mejor zona para vivir, trámites de transporte y asesoría legal estudiantil básica.',
      contactEmail: 'sofia.mendiburu@uady.mx',
      topics: ['Vivienda Segura', 'Rutas Va-y-Ven', 'Trámites locales'],
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 4.9
    }
  ];

  private alerts: AlertItem[] = [
    {
      id: 'alt-1',
      title: 'Ruta Nocturna Va-y-Ven Activa',
      description: 'Línea Periférico y Circuito Metropolitano operando con tarifa preferencial estudiantil con tarjeta inteligente.',
      category: 'transport',
      level: 'info',
      date: 'Hoy',
      source: 'Agencia de Transporte de Yucatán',
      badgeText: 'Transporte'
    }
  ];

  private guides: GuideItem[] = [
    {
      id: 'gd-1',
      title: 'Guía de Sobrevivencia al Calor Yucateco',
      category: 'lifestyle',
      summary: 'Consejos esenciales sobre hidratación, horarios de sol, transporte climatizado y sueros locales.',
      readTimeMinutes: 4,
      content: 'Bienvenido a Mérida. El clima es cálido y húmedo la mayor parte del año. Mantén siempre agua de chaya o electrolitos a la mano.'
    }
  ];

  // Auth & Student Methods
  public getStudent(id: string): Student | null {
    return this.students.find(s => s.id === id) || null;
  }

  public registerStudent(studentData: any): Student {
    const newStudent: Student = {
      id: `std-${Date.now()}`,
      firstName: studentData.firstName,
      lastName: studentData.lastName,
      age: Number(studentData.age),
      dateOfBirth: studentData.dateOfBirth,
      cityOfOrigin: studentData.cityOfOrigin,
      university: studentData.university,
      degree: studentData.degree,
      email: studentData.email.trim().toLowerCase(),
      interests: studentData.interests || ['Comunidad'],
      preferences: studentData.preferences || [],
      createdAt: new Date().toISOString()
    };

    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(studentData.password, salt, 64).toString('hex');
    this.credentials.set(newStudent.email, `${salt}:${hash}`);
    this.students.unshift(newStudent);
    return newStudent;
  }

  public updateStudentProfile(id: string, updates: Partial<Student>): Student | null {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) return null;
    this.students[index] = { ...this.students[index], ...updates };
    return this.students[index];
  }

  public getLatestStudent(): Student | null {
    return this.students[0] || null;
  }

  public emailExists(email: string): boolean {
    return this.students.some((student) => student.email === email.trim().toLowerCase());
  }

  public validateCredentials(email: string, password: string): Student | null {
    const normalizedEmail = email.trim().toLowerCase();
    const stored = this.credentials.get(normalizedEmail);
    if (!stored) return null;
    const [salt, storedHash] = stored.split(':');
    const candidate = scryptSync(password, salt, 64);
    if (!timingSafeEqual(candidate, Buffer.from(storedHash, 'hex'))) return null;
    return this.students.find((student) => student.email === normalizedEmail) || null;
  }

  public createSession(email: string): string {
    const token = randomBytes(32).toString('hex');
    this.sessions.set(token, email.trim().toLowerCase());
    return token;
  }

  public getStudentBySession(token?: string): Student | null {
    const email = token ? this.sessions.get(token) : undefined;
    return email ? this.students.find((student) => student.email === email) || null : null;
  }

  public deleteSession(token?: string): void {
    if (token) this.sessions.delete(token);
  }

  // Places Methods
  public getPlaces(filter?: { category?: string; interest?: PlaceInterest; budget?: BudgetLevel; securityLevel?: SecurityLevel; hasDiscount?: boolean }): Place[] {
    let result = [...this.places];
    if (!filter) return result;

    if (filter.category && filter.category !== 'all') {
      result = result.filter(p => p.category === filter.category);
    }
    if (filter.interest && filter.interest !== ('all' as any)) {
      result = result.filter(p => p.interest === filter.interest);
    }
    if (filter.budget && filter.budget !== ('all' as any)) {
      result = result.filter(p => p.budget === filter.budget);
    }
    if (filter.securityLevel && filter.securityLevel !== ('all' as any)) {
      result = result.filter(p => p.securityLevel === filter.securityLevel);
    }
    if (filter.hasDiscount) {
      result = result.filter(p => p.studentDiscount?.available);
    }

    return result;
  }

  public getRandomPlace(filter?: { interest?: PlaceInterest; budget?: BudgetLevel; securityLevel?: SecurityLevel }): Place | null {
    const filtered = this.getPlaces(filter);
    if (filtered.length === 0) {
      // fallback to all places if filter yields no matches
      return this.places[Math.floor(Math.random() * this.places.length)] || null;
    }
    return filtered[Math.floor(Math.random() * filtered.length)];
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
    const totalRating = place.reviews.reduce((sum, r) => sum + r.rating, place.rating * (place.reviewsCount - 1));
    place.rating = parseFloat((totalRating / place.reviewsCount).toFixed(1));
    return place;
  }

  // Activities Methods
  public getActivities(category?: string): StudentActivity[] {
    if (!category || category === 'all') return this.activities;
    return this.activities.filter(a => a.category === category);
  }

  public createActivity(input: CreateActivityInput, organizer: Student): StudentActivity {
    const newActivity: StudentActivity = {
      id: `act-${Date.now()}`,
      title: input.title,
      description: input.description,
      category: input.category,
      organizerId: organizer.id,
      organizerName: `${organizer.firstName} ${organizer.lastName}`,
      organizerUniversity: organizer.university,
      date: input.date,
      time: input.time,
      location: input.location,
      maxSpots: Number(input.maxSpots),
      joinedStudentIds: [organizer.id],
      status: 'open',
      createdAt: new Date().toISOString()
    };
    this.activities.unshift(newActivity);

    // Create notification
    this.addNotification({
      title: 'Nueva Actividad Creada',
      content: `Has creado la actividad "${newActivity.title}" para el ${newActivity.date}.`,
      category: 'activity',
      link: '/discover'
    });

    return newActivity;
  }

  public toggleJoinActivity(activityId: string, studentId: string): StudentActivity | null {
    const activity = this.activities.find(a => a.id === activityId);
    if (!activity) return null;

    const isJoined = activity.joinedStudentIds.includes(studentId);
    if (isJoined) {
      activity.joinedStudentIds = activity.joinedStudentIds.filter(id => id !== studentId);
      activity.status = 'open';
    } else {
      if (activity.joinedStudentIds.length < activity.maxSpots) {
        activity.joinedStudentIds.push(studentId);
        if (activity.joinedStudentIds.length >= activity.maxSpots) {
          activity.status = 'full';
        }
      }
    }

    return activity;
  }

  // Communities Methods
  public getCommunityGroups(type?: 'interest' | 'university'): CommunityGroup[] {
    if (!type) return this.communityGroups;
    return this.communityGroups.filter(g => g.type === type);
  }

  public toggleJoinCommunityGroup(groupId: string, studentId: string): CommunityGroup | null {
    const group = this.communityGroups.find(g => g.id === groupId);
    if (!group) return null;

    const isMember = group.members.includes(studentId);
    if (isMember) {
      group.members = group.members.filter(id => id !== studentId);
      group.memberCount = Math.max(0, group.memberCount - 1);
    } else {
      group.members.push(studentId);
      group.memberCount += 1;
    }

    return group;
  }

  public getForumPosts(search?: string, category?: string): ForumPost[] {
    let posts = [...this.forumPosts];
    if (category && category !== 'all') {
      posts = posts.filter(p => p.category === category);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.content.toLowerCase().includes(q) ||
        p.authorUniversity.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      );
    }
    return posts;
  }

  public addForumPost(postData: { authorName: string; authorUniversity: string; authorDegree?: string; category: ForumPost['category']; title: string; content: string; communityId?: string; tags?: string[] }): ForumPost {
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

  // Notifications Methods
  public getNotifications(): AppNotification[] {
    return this.notifications;
  }

  public markNotificationRead(id: string): void {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) notif.read = true;
  }

  public addNotification(data: { title: string; content: string; category: AppNotification['category']; link?: string; badgeText?: string }): AppNotification {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      ...data,
      timestamp: 'Hace un momento',
      read: false
    };
    this.notifications.unshift(newNotif);
    return newNotif;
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
