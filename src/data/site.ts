// Todo el contenido de la web vive aquí. Edita este archivo para actualizar textos y enlaces.

export const site = {
  name: 'La Caja Roja',
  url: 'https://lacajaroja.fm', // cámbialo por el dominio real
  description:
    'La Caja Roja: el programa de cultura y humor con ironía y sarcasmo hecho en Salamanca. Música, cine, teatro, sociedad e historia con Julia Perelétegui, Óscar Pérez e Ignacio Vicente.',
  station: 'Vive! Radio Salamanca',
  frequency: '87.7',
};

export const hosts = [
  {
    name: 'Julia Perelétegui',
    first: 'Julia',
    role: 'Al micro',
    note: 'Su nombre encabeza el programa en la parrilla de Radio Oasis. Al frente de la mesa, marca el ritmo y lleva la conversación de lo serio a lo absurdo sin pedir permiso.',
    channel: 'CH 01',
    level: 0.82,
  },
  {
    name: 'Óscar Pérez',
    first: 'Óscar',
    role: 'Al micro',
    note: 'Una de las tres voces fijas desde las primeras temporadas en Arenisca FM. Debate, opinión y comentario con la mala leche justa.',
    channel: 'CH 02',
    level: 0.7,
  },
  {
    name: 'Ignacio Vicente',
    first: 'Ignacio',
    role: 'Al micro',
    note: 'La tercera pata de la caja desde el principio. Cultura, historia y el contrapunto que convierte cualquier tema en un sketch.',
    channel: 'CH 03',
    level: 0.76,
  },
];

export const topics = ['Música', 'Cine', 'Teatro', 'Sociedad', 'Historia', 'Humor', 'Debate', 'Ironía', 'Sarcasmo', 'Cultura'];

// Trayectoria: el dial recorre las emisoras por las que ha pasado el programa.
export const stations = [
  {
    id: 'arenisca',
    freq: 'Arenisca FM',
    dial: 18,
    name: 'Arenisca FM',
    sub: 'Una producción de Grupo Experiencia',
    years: 'Hasta 2023',
    text: 'La caja se abre en Arenisca FM como “el programa de cultura, humor y mucho más”. Temporada tras temporada, Julia, Óscar e Ignacio graban semana a semana, con hitos como el radioteatro con Fernando Saldaña de mayo de 2023. Las redes ya se firmaban como @lacajarojafm.',
  },
  {
    id: 'oasis',
    freq: '105.9 FM',
    dial: 56,
    name: 'Radio Oasis Salamanca',
    sub: 'Emisora sociocomunitaria · Casa de la Juventud de Garrido',
    years: 'Domingos · 20–22 h',
    text: 'Vuelve La Caja Roja, ahora en directo todos los domingos de 20:00 a 22:00 en la 105.9 FM. Radio Oasis, que emite desde 1997 para dar voz a asociaciones y vecinos, la presenta como su “programa de éxito”: humor, debate y cultura durante dos horas.',
  },
  {
    id: 'vive',
    freq: '87.7 FM',
    dial: 88,
    name: 'Vive! Radio Salamanca',
    sub: 'La emisora de referencia en Castilla y León',
    years: 'Desde 2026',
    text: 'En mayo de 2026 el equipo pasa por el estudio de Vive! Salamanca con Nuria Hernández para dar “una gran noticia”. Hoy La Caja Roja forma parte de la familia de Vive! Radio y sigue creciendo en YouTube, Twitch y Spotify.',
  },
];

// Archivo: programas documentados públicamente (títulos tal y como se publicaron).
export const tapes = [
  { n: '01', era: 'Arenisca FM', date: '12 oct.', title: 'La caja roja · 12 de octubre', tags: ['Temporada en Arenisca'], color: '#e8dccb', ink: '#151010' },
  { n: '02', era: 'Arenisca FM', date: '8 nov.', title: 'La caja roja · 8 de noviembre', tags: ['Cultura', 'Humor'], color: '#1a1414', ink: '#f3ece2' },
  { n: '03', era: 'Arenisca FM', date: 'May. 2023', title: 'Radioteatro con Fernando Saldaña', tags: ['Radioteatro', 'Invitado'], color: '#d8231f', ink: '#fff6ea' },
  { n: '04', era: 'Arenisca FM', date: 'May. 2023', title: 'La caja roja · 30 de mayo', tags: ['Cierre de temporada'], color: '#f3ece2', ink: '#151010' },
  { n: '05', era: 'Radio Oasis', date: 'Prog. 3', title: 'La mentira · ¿Los hombres tienen género?', tags: ['Sociedad', 'Debate'], color: '#151010', ink: '#ff3b30' },
  { n: '06', era: 'Radio Oasis', date: 'Prog. 6', title: 'Especial Navidad: cenas de empresa y la Necroporra', tags: ['Especial', 'Necroporra'], color: '#d8231f', ink: '#fff6ea' },
  { n: '07', era: 'Radio Oasis', date: 'Prog. 12', title: 'Historia de amor y muerte · El rock soviético', tags: ['Historia', 'Música'], color: '#e8dccb', ink: '#151010' },
  { n: '08', era: 'Radio Oasis', date: 'Prog. 14', title: 'Manifestaciones y revueltas · La importancia de las amigas', tags: ['Sociedad', 'Historia'], color: '#1a1414', ink: '#f3ece2' },
  { n: '09', era: 'Radio Oasis', date: 'Prog. 16', title: 'El Consultorio de MariJulis · Heavys y monjas en Canadá', tags: ['Consultorio', 'Humor'], color: '#ff3b30', ink: '#151010' },
  { n: '10', era: 'Radio Oasis', date: 'Prog. 17', title: 'Los filosóficos de La Caja Roja · La Feria de Abril', tags: ['Filosofía', 'Juegos'], color: '#f3ece2', ink: '#d8231f' },
  { n: '11', era: 'Radio Oasis', date: 'Prog. 22', title: 'Las mujeres en la comedia · La baraja española', tags: ['Comedia', 'Cultura'], color: '#151010', ink: '#f3ece2' },
  { n: '12', era: 'Vive! Radio', date: 'May. 2026', title: 'La Caja Roja llega con una gran noticia', tags: ['Vive! Salamanca', 'Anuncio'], color: '#d8231f', ink: '#fff6ea' },
];

export const segments = [
  { k: 'Necroporra', t: 'La Necroporra de fin de año', d: 'Un clásico de los especiales navideños: apuestas (de humor negro) sobre el año que viene.' },
  { k: 'Consultorio', t: 'El Consultorio de MariJulis', d: 'Dudas de la audiencia respondidas con más ironía que criterio. O al revés.' },
  { k: 'Filosofía', t: 'Los filosóficos', d: 'Grandes preguntas, pequeñas respuestas y algún que otro debate que se va de madre.' },
  { k: 'Radioteatro', t: 'Radioteatro', d: 'Ficción sonora en antena, como la que hicieron con Fernando Saldaña.' },
  { k: 'Música', t: 'Rarezas musicales', d: 'Del rock soviético a heavys y monjas en Canadá: historias que no salen en las listas.' },
  { k: 'Debate', t: 'Temas que pican', d: 'Género, mentiras, revueltas, amistad, guerra… si incomoda, entra en la caja.' },
];

export const socials = [
  { id: 'youtube', label: 'YouTube', handle: '@lacajaroja_fm', url: 'https://www.youtube.com/@lacajaroja_fm', cta: 'Ver vídeos' },
  { id: 'twitch', label: 'Twitch', handle: 'lacajaroja_fm', url: 'https://www.twitch.tv/lacajaroja_fm', cta: 'Directos' },
  { id: 'spotify', label: 'Spotify', handle: 'La Caja Roja', url: 'https://open.spotify.com/show/2yjVjN2ql4iZFKh1wKaOHJ', cta: 'Escuchar' },
  { id: 'instagram', label: 'Instagram', handle: '@lacajaroja.fm', url: 'https://www.instagram.com/lacajaroja.fm', cta: 'Seguir' },
  { id: 'ivoox', label: 'iVoox', handle: 'Archivo Radio Oasis', url: 'https://www.ivoox.com/podcast-caja-roja_sq_f12340247_1.html', cta: 'Archivo' },
  { id: 'vive', label: 'Vive! Radio', handle: 'Salamanca', url: 'https://www.ivoox.com/podcast-vive-radio-salamanca_sq_f11881109_1.html', cta: 'La emisora' },
];

export const youtube = {
  channelId: 'UC5Dg5s4x2S0_U3hYgtZ6sag',
  uploads: 'UU5Dg5s4x2S0_U3hYgtZ6sag', // lista automática de subidas del canal
};

export const sources = [
  { t: 'Canal de YouTube', u: 'https://www.youtube.com/@lacajaroja_fm' },
  { t: 'Spotify', u: 'https://open.spotify.com/show/2yjVjN2ql4iZFKh1wKaOHJ' },
  { t: 'Radio Oasis · Programación', u: 'https://radiooasis.es/programacion/' },
  { t: 'iVoox · La Caja Roja (Radio Oasis)', u: 'https://www.ivoox.com/podcast-caja-roja_sq_f12340247_1.html' },
  { t: 'iVoox · La caja roja by Grupo Experiencia', u: 'https://www.ivoox.com/podcast-caja-roja-by-grupo-experiencia_sq_f11686234_1.html' },
  { t: 'Vive! Radio Salamanca (podcast)', u: 'https://www.ivoox.com/podcast-vive-radio-salamanca_sq_f11881109_1.html' },
];
