import aula from '@/assets/aula.svg'
import barras from '@/assets/barras.svg'
import circuito from '@/assets/circuito.svg'
import natacion from '@/assets/natacion.svg'
import type { Facility, Plan, Program } from '@/types'

export const programs: Program[] = [
  {
    icon: 'circuit',
    area: 'Física',
    title: 'Circuitos de instrucción',
    description: 'Estaciones de fuerza, agilidad y coordinación al aire libre.',
    topics: ['Barras y planchas', 'Abdominales', 'Trepa de soga y obstáculos'],
  },
  {
    icon: 'stopwatch',
    area: 'Física',
    title: 'Resistencia y velocidad',
    description: 'Progresiones de carrera con control de tiempos semana a semana.',
    topics: ['Fondo', 'Series de velocidad', 'Acondicionamiento general'],
  },
  {
    icon: 'waves',
    area: 'Física',
    title: 'Natación',
    description: 'Aprende o mejora tu nado para afrontar la prueba en piscina con seguridad.',
    topics: ['Técnica de nado', 'Respiración y resistencia', 'Control de tiempos'],
  },
  {
    icon: 'target',
    area: 'Física',
    title: 'Simulacros de pruebas PNP',
    description: 'Ensayos cronometrados de las pruebas de esfuerzo para llegar sin sorpresas.',
    topics: ['Medición de marcas', 'Técnica de ejecución', 'Plan de mejora individual'],
  },
  {
    icon: 'brain',
    area: 'Académica',
    title: 'Razonamiento',
    description: 'Método y velocidad para resolver bajo presión.',
    topics: ['Razonamiento matemático', 'Razonamiento verbal', 'Simulacros tipo examen'],
  },
  {
    icon: 'book',
    area: 'Académica',
    title: 'Cultura general',
    description: 'Los temas de conocimiento que todo postulante debe dominar.',
    topics: ['Historia y geografía del Perú', 'Educación cívica', 'Actualidad'],
  },
  {
    icon: 'compass',
    area: 'Académica',
    title: 'Orientación al postulante',
    description: 'Acompañamiento para organizar tu preparación y tus requisitos.',
    topics: ['Cronograma personal', 'Hábitos de estudio', 'Preparación para entrevista'],
  },
]

export const facilities: Facility[] = [
  { image: circuito, title: 'Pista y circuito', alt: 'Ilustración de cadetes corriendo' },
  { image: barras, title: 'Zona de barras', alt: 'Ilustración de cadetes haciendo dominadas' },
  { image: natacion, title: 'Natación', alt: 'Ilustración de un cadete nadando en piscina' },
  { image: aula, title: 'Aula académica', alt: 'Ilustración de alumnos en clase' },
]

export const steps = [
  { title: 'Diagnóstico', text: 'Medimos tu punto de partida: físico y académico.' },
  { title: 'Tu plan', text: 'Armamos tu cronograma según lo que necesitas reforzar.' },
  { title: 'Progresión', text: 'Entrenas y estudias cada semana con seguimiento cercano.' },
  { title: 'Simulacros', text: 'Ensayos cronometrados antes de cada convocatoria.' },
]

// Precios en soles.
export const vacancies = 40

export const plans: Plan[] = [
  {
    id: 'fisico',
    name: 'Plan Físico',
    price: 280,
    period: 'al mes',
    features: ['Circuitos y resistencia', 'Natación', 'Simulacros de pruebas', 'Control de marcas'],
  },
  {
    id: 'integral',
    name: 'Plan Integral',
    price: 500,
    period: 'al mes',
    features: [
      'Todo el Plan Físico',
      'Natación',
      'Razonamiento y cultura general',
      'Orientación al postulante',
      'Panel de progreso',
    ],
    featured: true,
  },
  {
    id: 'academico',
    name: 'Plan Académico',
    price: 300,
    period: 'al mes',
    features: ['Razonamiento', 'Cultura general', 'Simulacros tipo examen'],
  },
]

const priceList = plans.map((plan) => `${plan.name}: S/ ${plan.price} ${plan.period}`).join('. ')

export const faqs = [
  {
    question: '¿Cuántas vacantes hay?',
    answer: `Solo ${vacancies}. Trabajamos con un grupo reducido para acompañar a cada alumno.`,
  },
  { question: '¿Cuánto cuestan los planes?', answer: `${priceList}.` },
  {
    question: '¿Tengo que saber nadar?',
    answer:
      'No es necesario para empezar: el programa de natación sirve para aprender o mejorar tu nado. Viene en el Plan Físico y en el Plan Integral.',
  },
  {
    question: '¿Puedo llevar solo la preparación académica?',
    answer: 'Sí. El Plan Académico incluye razonamiento, cultura general y simulacros tipo examen.',
  },
  {
    question: '¿La academia pertenece a la Policía Nacional del Perú?',
    answer:
      'No. Somos una academia privada de preparación y no pertenecemos ni representamos a la PNP.',
  },
  {
    question: '¿Cómo me inscribo?',
    answer:
      'Elige tu plan y envíanos el formulario de contacto. Te respondemos con los pasos de la matrícula.',
  },
]
