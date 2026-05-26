import { HskLevel, PartOfSpeech } from '../../database/entities/enums';

export type HskTheme =
  | 'Salutations'
  | 'Pronoms'
  | 'Famille'
  | 'Personnes'
  | 'Nombres'
  | 'Classificateurs'
  | 'Temps'
  | 'Corps'
  | 'Nourriture'
  | 'Couleurs'
  | 'Vêtements'
  | 'Animaux'
  | 'Nature'
  | 'Lieux'
  | 'Transport'
  | 'Maison'
  | 'École'
  | 'Travail'
  | 'Santé'
  | 'Argent'
  | 'Technologie'
  | 'Loisirs'
  | 'Communication'
  | 'Direction'
  | 'Verbes courants'
  | 'Adjectifs'
  | 'Adverbes'
  | 'Particules'
  | 'Pays et langues'
  | 'Émotions';

export const HSK_THEMES: HskTheme[] = [
  'Salutations',
  'Pronoms',
  'Famille',
  'Personnes',
  'Nombres',
  'Classificateurs',
  'Temps',
  'Corps',
  'Nourriture',
  'Couleurs',
  'Vêtements',
  'Animaux',
  'Nature',
  'Lieux',
  'Transport',
  'Maison',
  'École',
  'Travail',
  'Santé',
  'Argent',
  'Technologie',
  'Loisirs',
  'Communication',
  'Direction',
  'Verbes courants',
  'Adjectifs',
  'Adverbes',
  'Particules',
  'Pays et langues',
  'Émotions',
];

export interface HskEntry {
  simplified: string;
  traditional?: string;
  pinyinTone: string;
  pinyinPlain: string;
  meaningFr: string;
  meaningEn: string;
  partOfSpeech: PartOfSpeech;
  theme: HskTheme;
  hskLevel: HskLevel;
}
