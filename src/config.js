// ============================================================
// src/config.js — EDITA AQUÍ para cambiar datos del negocio
// ============================================================

export const BUSINESS = {
  name: 'PetSafe Care',
  tagline: 'El hogar de confianza para tu mascota',
  description:
    'Guardería, hospedaje y centro de cuidado para mascotas en Lima, Perú',
  // Número de WhatsApp (sin +, sin espacios)
  whatsappNumber: '51959334882',
  // Texto que se abre automáticamente en WhatsApp
  whatsappMessage:
    'Hola, quiero reservar un servicio para mi mascota. ¿Me brindan información sobre disponibilidad y precios?',
  // Teléfono visible en la web
  phone: '+51 959 334 882',
  email: 'rojasgarayjoseignacio@gmail.com',
  location: 'Los Olivos, Lima, Perú',
  hours: '7:00 a.m. – 8:00 p.m.',
  hoursDetail: 'Lunes a Sábado, 7:00 a.m. – 8:00 p.m.',
  aboutDescription:
    'Somos un centro integral de cuidado para mascotas en Los Olivos, Lima. Brindamos hospedaje, paseos, baños y movilidad con personal capacitado y mucho amor. Tu mascota es nuestra prioridad.',
}

export const SERVICES = [
  {
    id: 1,
    icon: '🏠',
    title: 'Hospedaje',
    description:
      'Tu mascota se queda con nosotros en un ambiente cómodo, seguro y lleno de amor mientras estás fuera.',
    price: 'S/50.00',
    priceDetail: 'por día',
  },
  {
    id: 2,
    icon: '🦮',
    title: 'Paseos',
    description:
      'Paseos diarios supervisados para que tu mascota se ejercite, explore y socialice de forma segura.',
    price: 'S/20.00',
    priceDetail: 'por paseo',
  },
  {
    id: 3,
    icon: '🛁',
    title: 'Baños',
    description:
      'Servicio de baño con productos especiales para mascotas, dejando a tu peludo limpio y con buen olor.',
    price: 'Desde S/45.00',
    priceDetail: '',
  },
  {
    id: 4,
    icon: '📅',
    title: 'Plan Mensual de Paseos',
    description:
      'La mejor opción para tu mascota activa. Paseos regulares durante todo el mes a un precio especial.',
    price: 'S/180.00',
    priceDetail: 'mensual',
  },
  {
    id: 5,
    icon: '🚗',
    title: 'Servicio de Movilidad',
    description:
      'Recogemos y llevamos a tu mascota de casa al centro y viceversa de forma segura y puntual.',
    price: 'S/15.00',
    priceDetail: 'por servicio',
  },
]

export const BENEFITS = [
  {
    icon: '✅',
    title: 'Personal capacitado',
    description:
      'Nuestro equipo está capacitado en el cuidado, manejo y bienestar de mascotas.',
  },
  {
    icon: '🔒',
    title: 'Ambiente seguro',
    description:
      'Instalaciones diseñadas para que tu mascota esté protegida y cómoda en todo momento.',
  },
  {
    icon: '❤️',
    title: 'Atención personalizada',
    description:
      'Cada mascota recibe atención individual, respetando su carácter y necesidades.',
  },
  {
    icon: '📱',
    title: 'Reportes por WhatsApp',
    description:
      'Te enviamos fotos y actualizaciones para que estés tranquilo sobre el estado de tu mascota.',
  },
  {
    icon: '🕐',
    title: 'Horario amplio',
    description:
      'Atendemos de 7:00 a.m. a 8:00 p.m. para adaptarnos a tu agenda.',
  },
  {
    icon: '📍',
    title: 'Cobertura en Lima',
    description:
      'Servicio de movilidad disponible en Los Olivos y Lima para que no tengas que preocuparte por el transporte.',
  },
]

// Cambia esta URL cuando obtengas tu link de Vercel o dominio propio
export const SITE_URL = 'https://petsafe-care.vercel.app'
// ✅ URL actualizada con el link real de Vercel
