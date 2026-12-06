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

export const SCHOOL_NAME = 'COLÉGIO ESTADUAL VINÍCIUS DE MORAIS';
export const INTRO_REPLAY_EVENT = 'canaa:replay-intro';

export function requestTheatreReplay() {
  window.dispatchEvent(new Event(INTRO_REPLAY_EVENT));
}
