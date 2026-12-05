export const SCENE_LABELS = [
  'La llegada',
  'La admisión',
  'El veredicto',
  'Las razones',
  'Los compromisos',
  'Cien días',
  'La última carta',
] as const;

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'] as const;

export const CONCEPT =
  'Has sido admitida para ocupar un lugar que nadie más podría ocupar: el de la persona que quiero elegir todos los días de mi vida.';

export const SPECIAL_DATE = '27 de agosto de 2026';
export const SPECIAL_TIME = '8:26 a. m.';
export const SPECIAL_DATE_TIME = '2026-08-27T08:26';

export type ProseTone = 'normal' | 'strong' | 'soft';

export type ProseParagraph = {
  text: string;
  tone?: ProseTone;
};

export const LETTER_PARAGRAPHS: ProseParagraph[] = [
  {
    text: 'Después de una búsqueda que probablemente ni siquiera sabías que estaba ocurriendo, la oficina de admisiones tiene una noticia muy especial para ti.',
  },
  {
    text: 'Entre millones de personas, entre tantas historias posibles y tantos caminos que podrían haberse cruzado, hubo una bruja excepcional que terminó encontrando un lugar demasiado especial en mi vida.',
  },
  {
    text: 'Y esa persona eres tú.',
    tone: 'strong',
  },
  {
    text: 'Por eso, quiero comunicarte que has sido admitida para ocupar uno de los lugares más importantes de mi existencia: ser la dueña de mi corazón y la persona con quien deseo compartir todos los capítulos que todavía nos faltan por escribir.',
  },
];

export const REVEAL_NOTE =
  'No existe una segunda candidata. No existe una lista de espera. El corazón ya reconoció a su única elegida.';

export const REASONS = [
  'Por la manera en que haces que mis días sean diferentes.',
  'Por tu forma de ser y todos esos pequeños detalles que te hacen única.',
  'Porque incluso desde lejos consigues hacerme sentir acompañado.',
  'Porque me gusta conocerte cada día un poquito más.',
  'Porque quiero conocer tus sueños, tus miedos, tus alegrías y también tus días difíciles.',
  'Porque no necesito que seas perfecta para saber que eres especial para mí.',
  'Porque entre todas las personas que podría encontrar, eres tú con quien quiero seguir construyendo algo extraordinario.',
] as const;

export const CONDITIONS = [
  'Abrazos ilimitados, especialmente cuando por fin podamos estar juntos.',
  'Besos pendientes que deberán ser entregados personalmente.',
  'Derecho permanente a recibir amor, respeto y paciencia.',
  'Disponibilidad para escuchar tus historias, incluso las más pequeñas.',
  'Acompañamiento en los días buenos y en los complicados.',
  'Renovación diaria de mi decisión de seguir eligiéndote.',
  'Una cantidad indefinida de recuerdos que todavía tenemos que construir, dentro y fuera del castillo.',
] as const;

export const CONDITIONS_WARNING =
  'Advertencia: esta admisión puede provocar sonrisas inesperadas, ganas de abrazar y exceso de amor.';

export const DAYS_PARAGRAPHS = [
  'Quizás para otras personas cien días no parezcan demasiado tiempo, pero para mí representan cien días de conversaciones, sonrisas, aprendizajes, momentos especiales y una historia mágica que apenas está comenzando.',
  'No quiero que estos cien días sean solamente un recuerdo bonito. Quiero que sean el primero de muchísimos aniversarios que podamos celebrar.',
] as const;

export const FINAL_PARAGRAPHS: ProseParagraph[] = [
  {
    text: 'Y si algún día me preguntaran qué fue lo mejor que me pasó durante estos cien días, no tendría que pensarlo demasiado.',
  },
  {
    text: 'Diría tu nombre.',
    tone: 'strong',
  },
  {
    text: 'Porque no sé cuántos capítulos tendrá nuestra historia, ni cuántos lugares conoceremos, ni cuántas cosas nos esperan. Pero sí sé que me gustaría descubrir todo eso contigo.',
  },
  {
    text: 'Quiero que algún día podamos mirar hacia atrás y recordar que todo comenzó con dos personas que, incluso estando lejos, decidieron darse una oportunidad.',
  },
  {
    text: 'Quiero conocerte en persona, abrazarte durante mucho tiempo, compartir momentos que hasta ahora solamente hemos imaginado y construir recuerdos que ningún kilómetro pueda reemplazar.',
  },
  {
    text: 'No te estoy prometiendo una historia perfecta. Te estoy diciendo que quiero cuidar la que estamos construyendo.',
  },
  {
    text: 'Hoy son cien días. Mañana será otro día para elegirte.',
  },
  {
    text: 'Y si tuviera que volver al principio, conociendo todo lo que sé ahora, volvería a elegirte a ti.',
  },
  {
    text: 'Feliz día 100, mi amor.',
    tone: 'strong',
  },
];

export function countWords(paragraphs: readonly ProseParagraph[]) {
  return paragraphs.reduce((total, paragraph) => {
    const clean = paragraph.text.trim();
    return total + (clean.length === 0 ? 0 : clean.split(/\s+/).length);
  }, 0);
}
