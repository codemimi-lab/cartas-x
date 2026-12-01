// Los 12 personajes de Cartas X.
// Regla de diseño: cada atributo tiene 12 valores DISTINTOS,
// así en un choque nunca puede haber empate.

export interface Personaje {
  nombre: string;
  apodo: string;
  aldea: string;
  poder: number;
  velocidad: number;
  chakra: number;
  defensa: number;
}

export type Atributo = 'poder' | 'velocidad' | 'chakra' | 'defensa';

export const ATRIBUTOS: { clave: Atributo; etiqueta: string }[] = [
  { clave: 'poder', etiqueta: 'PODER' },
  { clave: 'velocidad', etiqueta: 'VELOC.' },
  { clave: 'chakra', etiqueta: 'CHAKRA' },
  { clave: 'defensa', etiqueta: 'DEFENSA' },
];

export const PERSONAJES: Personaje[] = [
  { nombre: 'NARUTO', apodo: 'EL RUBIO', aldea: 'HOJA', poder: 85, velocidad: 74, chakra: 98, defensa: 70 },
  { nombre: 'SASUKE', apodo: 'ULTIMOTIVO', aldea: 'HOJA', poder: 90, velocidad: 92, chakra: 86, defensa: 62 },
  { nombre: 'SAKURA', apodo: 'PUÑO DIVINO', aldea: 'HOJA', poder: 95, velocidad: 68, chakra: 52, defensa: 96 },
  { nombre: 'KAKASHI', apodo: 'EL COPION', aldea: 'HOJA', poder: 80, velocidad: 86, chakra: 68, defensa: 74 },
  { nombre: 'HINATA', apodo: 'BYAKUGAN', aldea: 'HOJA', poder: 58, velocidad: 80, chakra: 82, defensa: 66 },
  { nombre: 'SHIKAMARU', apodo: 'EL GENIO', aldea: 'HOJA', poder: 55, velocidad: 46, chakra: 60, defensa: 50 },
  { nombre: 'ROCK LEE', apodo: 'LA BESTIA', aldea: 'HOJA', poder: 70, velocidad: 97, chakra: 20, defensa: 82 },
  { nombre: 'GAARA', apodo: 'ARENA VIVA', aldea: 'ARENA', poder: 76, velocidad: 60, chakra: 92, defensa: 98 },
  { nombre: 'ITACHI', apodo: 'OJOS ROJOS', aldea: 'ANBU', poder: 88, velocidad: 90, chakra: 88, defensa: 58 },
  { nombre: 'JIRAIYA', apodo: 'EL SANIN', aldea: 'SAPI', poder: 92, velocidad: 70, chakra: 90, defensa: 86 },
  { nombre: 'OROCHIMARU', apodo: 'SERPIENTE', aldea: 'SAPI', poder: 83, velocidad: 76, chakra: 94, defensa: 90 },
  { nombre: 'PAIN', apodo: 'DIOS RINNE', aldea: 'NUKE', poder: 97, velocidad: 64, chakra: 96, defensa: 78 },
];
