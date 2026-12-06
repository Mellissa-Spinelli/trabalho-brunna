export const PROJECT_MEMBERS = Object.freeze([
  'Ana Luiza Arruda',
  'Ana Luiza Ribeiro',
  'Anna Jullia',
  'Bruna Gabrielly',
  'Brunna Spinelli',
  'Jamyle',
  'Jorge',
  'Maria Eduarda',
  'Natan',
  'Nathalia Lopes',
  'Nathalia Tavares',
]);

export const SCHOOL_NAME = 'CEPMG Hélio Veloso';
export const TEACHER_LINE = 'Profª: Tânia';
export const SUBJECT_LINE = 'Matéria: Língua Portuguesa';
export const INTRO_REPLAY_EVENT = 'canaa:replay-intro';

export function requestTheatreReplay() {
  window.dispatchEvent(new Event(INTRO_REPLAY_EVENT));
}
