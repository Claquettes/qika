import type { StarterEntry } from './starter-dictionary';

/**
 * Vocabulaire type Duolingo (chinois) — niveaux 1 à 3 :
 * nourriture, nationalités (X + 人), professions courantes.
 * Les entrées sont en français pour le champ `meaning` côté seed.
 */
export type DuolingoLevelSeed = {
  level: 1 | 2 | 3;
  /** Nom de catégorie unique (table `categories`) */
  categoryName: string;
  entries: StarterEntry[];
};

export const DUOLINGO_CHINESE_LEVELS: DuolingoLevelSeed[] = [
  {
    level: 1,
    categoryName: 'Duolingo — Niveau 1 · Nourriture',
    entries: [
      { simplified: '面条', pinyinTone: 'miàntiáo', pinyinPlain: 'miantiao', meaningFr: 'nouilles', meaningEn: 'noodles' },
      { simplified: '面包', pinyinTone: 'miànbāo', pinyinPlain: 'mianbao', meaningFr: 'pain', meaningEn: 'bread' },
      { simplified: '苹果', pinyinTone: 'píngguǒ', pinyinPlain: 'pingguo', meaningFr: 'pomme', meaningEn: 'apple' },
      { simplified: '鸡蛋', pinyinTone: 'jīdàn', pinyinPlain: 'jidan', meaningFr: 'œuf', meaningEn: 'egg' },
      { simplified: '咖啡', pinyinTone: 'kāfēi', pinyinPlain: 'kafei', meaningFr: 'café', meaningEn: 'coffee' },
      { simplified: '牛奶', pinyinTone: 'niúnǎi', pinyinPlain: 'niunai', meaningFr: 'lait', meaningEn: 'milk' },
      { simplified: '水果', pinyinTone: 'shuǐguǒ', pinyinPlain: 'shuiguo', meaningFr: 'fruit', meaningEn: 'fruit' },
      { simplified: '肉', pinyinTone: 'ròu', pinyinPlain: 'rou', meaningFr: 'viande', meaningEn: 'meat' },
      { simplified: '菜', pinyinTone: 'cài', pinyinPlain: 'cai', meaningFr: 'plat / légume', meaningEn: 'dish / vegetable' },
      { simplified: '早饭', pinyinTone: 'zǎofàn', pinyinPlain: 'zaofan', meaningFr: 'petit-déjeuner', meaningEn: 'breakfast' },
      { simplified: '午饭', pinyinTone: 'wǔfàn', pinyinPlain: 'wufan', meaningFr: 'déjeuner', meaningEn: 'lunch' },
      { simplified: '晚饭', pinyinTone: 'wǎnfàn', pinyinPlain: 'wanfan', meaningFr: 'dîner', meaningEn: 'dinner' },
      { simplified: '包子', pinyinTone: 'bāozi', pinyinPlain: 'baozi', meaningFr: 'petit pain fourré à la vapeur', meaningEn: 'steamed bun' },
      { simplified: '饺子', pinyinTone: 'jiǎozi', pinyinPlain: 'jiaozi', meaningFr: 'raviolis chinois', meaningEn: 'dumplings' },
      { simplified: '汤', pinyinTone: 'tāng', pinyinPlain: 'tang', meaningFr: 'soupe', meaningEn: 'soup' },
      { simplified: '米饭', pinyinTone: 'mǐfàn', pinyinPlain: 'mifan', meaningFr: 'riz cuit', meaningEn: 'cooked rice' },
      { simplified: '茶', pinyinTone: 'chá', pinyinPlain: 'cha', meaningFr: 'thé', meaningEn: 'tea' },
      { simplified: '水', pinyinTone: 'shuǐ', pinyinPlain: 'shui', meaningFr: 'eau', meaningEn: 'water' },
    ],
  },
  {
    level: 2,
    categoryName: 'Duolingo — Niveau 2 · Nationalités',
    entries: [
      { simplified: '中国人', pinyinTone: 'Zhōngguórén', pinyinPlain: 'zhongguoren', meaningFr: 'Chinois (personne)', meaningEn: 'Chinese (person)' },
      { simplified: '美国人', pinyinTone: 'Měiguórén', pinyinPlain: 'meiguoren', meaningFr: 'Américain / Américaine', meaningEn: 'American' },
      { simplified: '法国人', pinyinTone: 'Fǎguórén', pinyinPlain: 'faguoren', meaningFr: 'Français / Française', meaningEn: 'French' },
      { simplified: '英国人', pinyinTone: 'Yīngguórén', pinyinPlain: 'yingguoren', meaningFr: 'Britannique', meaningEn: 'British' },
      { simplified: '德国人', pinyinTone: 'Déguórén', pinyinPlain: 'deguoren', meaningFr: 'Allemand / Allemande', meaningEn: 'German' },
      { simplified: '日本人', pinyinTone: 'Rìběnrén', pinyinPlain: 'ribenren', meaningFr: 'Japonais / Japonaise', meaningEn: 'Japanese' },
      { simplified: '韩国人', pinyinTone: 'Hánguórén', pinyinPlain: 'hanguoren', meaningFr: 'Coréen / Coréenne', meaningEn: 'Korean' },
      { simplified: '加拿大人', pinyinTone: 'Jiānádàrén', pinyinPlain: 'jianadaren', meaningFr: 'Canadien / Canadienne', meaningEn: 'Canadian' },
      { simplified: '澳大利亚人', pinyinTone: 'Àodàlìyàrén', pinyinPlain: 'aodaliyaren', meaningFr: 'Australien / Australienne', meaningEn: 'Australian' },
      { simplified: '西班牙人', pinyinTone: 'Xībānyárén', pinyinPlain: 'xibanyaren', meaningFr: 'Espagnol / Espagnole', meaningEn: 'Spanish' },
      { simplified: '意大利人', pinyinTone: 'Yìdàlìrén', pinyinPlain: 'yidaliren', meaningFr: 'Italien / Italienne', meaningEn: 'Italian' },
      { simplified: '俄罗斯人', pinyinTone: 'Éluósīrén', pinyinPlain: 'eluosiren', meaningFr: 'Russe (personne)', meaningEn: 'Russian' },
      { simplified: '墨西哥人', pinyinTone: 'Mòxīgērén', pinyinPlain: 'moxigeren', meaningFr: 'Mexicain / Mexicaine', meaningEn: 'Mexican' },
      { simplified: '巴西人', pinyinTone: 'Bāxīrén', pinyinPlain: 'baxiren', meaningFr: 'Brésilien / Brésilienne', meaningEn: 'Brazilian' },
      { simplified: '印度人', pinyinTone: 'Yìndùrén', pinyinPlain: 'yinduren', meaningFr: 'Indien / Indienne', meaningEn: 'Indian' },
    ],
  },
  {
    level: 3,
    categoryName: 'Duolingo — Niveau 3 · Professions',
    entries: [
      { simplified: '医生', pinyinTone: 'yīshēng', pinyinPlain: 'yisheng', meaningFr: 'médecin', meaningEn: 'doctor' },
      { simplified: '护士', pinyinTone: 'hùshì', pinyinPlain: 'hushi', meaningFr: 'infirmier / infirmière', meaningEn: 'nurse' },
      { simplified: '老师', pinyinTone: 'lǎoshī', pinyinPlain: 'laoshi', meaningFr: 'professeur / enseignant', meaningEn: 'teacher' },
      { simplified: '学生', pinyinTone: 'xuéshēng', pinyinPlain: 'xuesheng', meaningFr: 'étudiant / étudiante', meaningEn: 'student' },
      { simplified: '律师', pinyinTone: 'lǜshī', pinyinPlain: 'lüshi', meaningFr: 'avocat / avocate', meaningEn: 'lawyer' },
      { simplified: '工程师', pinyinTone: 'gōngchéngshī', pinyinPlain: 'gongchengshi', meaningFr: 'ingénieur / ingénieure', meaningEn: 'engineer' },
      { simplified: '厨师', pinyinTone: 'chúshī', pinyinPlain: 'chushi', meaningFr: 'cuisinier / cuisinière', meaningEn: 'chef / cook' },
      { simplified: '警察', pinyinTone: 'jǐngchá', pinyinPlain: 'jingcha', meaningFr: 'policier / policière', meaningEn: 'police officer' },
      { simplified: '商人', pinyinTone: 'shāngrén', pinyinPlain: 'shangren', meaningFr: 'commerçant / commerçante', meaningEn: 'businessperson' },
      { simplified: '司机', pinyinTone: 'sījī', pinyinPlain: 'siji', meaningFr: 'chauffeur / chauffeuse', meaningEn: 'driver' },
      { simplified: '服务员', pinyinTone: 'fúwùyuán', pinyinPlain: 'fuwuyuan', meaningFr: 'serveur / serveuse', meaningEn: 'waiter / waitress' },
      { simplified: '记者', pinyinTone: 'jìzhě', pinyinPlain: 'jizhe', meaningFr: 'journaliste', meaningEn: 'journalist' },
      { simplified: '演员', pinyinTone: 'yǎnyuán', pinyinPlain: 'yanyuan', meaningFr: 'acteur / actrice', meaningEn: 'actor' },
      { simplified: '农民', pinyinTone: 'nóngmín', pinyinPlain: 'nongmin', meaningFr: 'agriculteur / agricultrice', meaningEn: 'farmer' },
      { simplified: '工人', pinyinTone: 'gōngrén', pinyinPlain: 'gongren', meaningFr: 'ouvrier / ouvrière', meaningEn: 'worker' },
      { simplified: '老板', pinyinTone: 'lǎobǎn', pinyinPlain: 'laoban', meaningFr: 'patron / patronne', meaningEn: 'boss' },
    ],
  },
];
