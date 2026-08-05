export const APP_CONFIG = {
  appName: 'Nidus Mérida',
  tagline: 'La plataforma integral para estudiantes foráneos en Mérida',
  city: 'Mérida',
  state: 'Yucatán',
  country: 'México',
  coordinates: {
    lat: 20.9676,
    lng: -89.6242,
  },
  weatherApiUrl: 'https://api.open-meteo.com/v1/forecast?latitude=20.9676&longitude=-89.6242&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=America%2FMerida',
  universities: [
    'Universidad Autónoma de Yucatán (UADY)',
    'Universidad Anáhuac Mayab',
    'Universidad Marista de Mérida',
    'Instituto Tecnológico de Mérida (ITM)',
    'Universidad Modelo',
    'Universidad Tecnológica Metropolitana (UTM)',
    'Universidad Vizcaya de las Américas',
    'Universidad Privada de la Península (UPP)'
  ],
  degrees: [
    'Ingeniería en Sistemas / Computación',
    'Medicina Cirujano',
    'Derecho y Ciencias Jurídicas',
    'Arquitectura y Diseño',
    'Administración y Negocios Internacionales',
    'Mercadotecnia y Comunicación',
    'Psicología',
    'Odontología',
    'Gastronomía y Turismo',
    'Veterinaria y Zootecnia'
  ],
  colors: {
    white: '#FFFFFF',
    navyBg: '#0F172A',
    navyAccent: '#1E3A8A',
    mustardPrimary: '#F59E0B',
    mustardDark: '#D97706',
    mustardLight: '#FEF3C7',
  }
};
