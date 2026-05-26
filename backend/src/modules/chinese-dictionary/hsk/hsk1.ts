import { HskLevel, PartOfSpeech } from '../../database/entities/enums';
import { HskEntry } from './types';

const L = HskLevel.HSK1;

export const HSK1_ENTRIES: HskEntry[] = [
  // ── Salutations / expressions ────────────────────────────────────────────
  { simplified: '你好', pinyinTone: 'nǐ hǎo', pinyinPlain: 'ni hao', meaningFr: 'bonjour', meaningEn: 'hello', partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '再见', pinyinTone: 'zàijiàn', pinyinPlain: 'zaijian', meaningFr: 'au revoir', meaningEn: 'goodbye', partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '谢谢', pinyinTone: 'xièxie', pinyinPlain: 'xiexie', meaningFr: 'merci', meaningEn: 'thank you', partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '不客气', pinyinTone: 'bù kèqi', pinyinPlain: 'bu keqi', meaningFr: 'de rien', meaningEn: "you're welcome", partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '对不起', pinyinTone: 'duìbuqǐ', pinyinPlain: 'duibuqi', meaningFr: 'désolé', meaningEn: 'sorry', partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '没关系', pinyinTone: 'méi guānxi', pinyinPlain: 'mei guanxi', meaningFr: "ce n'est rien", meaningEn: "it doesn't matter", partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '请', pinyinTone: 'qǐng', pinyinPlain: 'qing', meaningFr: "s'il vous plaît / inviter", meaningEn: 'please / to invite', partOfSpeech: PartOfSpeech.VERB, theme: 'Salutations', hskLevel: L },
  { simplified: '喂', pinyinTone: 'wéi', pinyinPlain: 'wei', meaningFr: 'allô (téléphone)', meaningEn: 'hello (on phone)', partOfSpeech: PartOfSpeech.INTERJECTION, theme: 'Salutations', hskLevel: L },

  // ── Pronoms ──────────────────────────────────────────────────────────────
  { simplified: '我', pinyinTone: 'wǒ', pinyinPlain: 'wo', meaningFr: 'je / moi', meaningEn: 'I / me', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '你', pinyinTone: 'nǐ', pinyinPlain: 'ni', meaningFr: 'tu / toi', meaningEn: 'you', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '他', pinyinTone: 'tā', pinyinPlain: 'ta', meaningFr: 'il / lui', meaningEn: 'he / him', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '她', pinyinTone: 'tā', pinyinPlain: 'ta', meaningFr: 'elle', meaningEn: 'she / her', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '我们', pinyinTone: 'wǒmen', pinyinPlain: 'women', meaningFr: 'nous', meaningEn: 'we / us', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '这', pinyinTone: 'zhè', pinyinPlain: 'zhe', meaningFr: 'ceci / ce', meaningEn: 'this', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '那', pinyinTone: 'nà', pinyinPlain: 'na', meaningFr: 'cela / ce', meaningEn: 'that', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '哪', pinyinTone: 'nǎ', pinyinPlain: 'na', meaningFr: 'quel / lequel', meaningEn: 'which', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '谁', pinyinTone: 'shéi', pinyinPlain: 'shei', meaningFr: 'qui', meaningEn: 'who', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '什么', pinyinTone: 'shénme', pinyinPlain: 'shenme', meaningFr: 'quoi / quel', meaningEn: 'what', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '哪儿', pinyinTone: 'nǎr', pinyinPlain: 'nar', meaningFr: 'où', meaningEn: 'where', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },

  // ── Nombres ──────────────────────────────────────────────────────────────
  { simplified: '一', pinyinTone: 'yī', pinyinPlain: 'yi', meaningFr: 'un', meaningEn: 'one', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '二', pinyinTone: 'èr', pinyinPlain: 'er', meaningFr: 'deux', meaningEn: 'two', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '三', pinyinTone: 'sān', pinyinPlain: 'san', meaningFr: 'trois', meaningEn: 'three', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '四', pinyinTone: 'sì', pinyinPlain: 'si', meaningFr: 'quatre', meaningEn: 'four', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '五', pinyinTone: 'wǔ', pinyinPlain: 'wu', meaningFr: 'cinq', meaningEn: 'five', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '六', pinyinTone: 'liù', pinyinPlain: 'liu', meaningFr: 'six', meaningEn: 'six', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '七', pinyinTone: 'qī', pinyinPlain: 'qi', meaningFr: 'sept', meaningEn: 'seven', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '八', pinyinTone: 'bā', pinyinPlain: 'ba', meaningFr: 'huit', meaningEn: 'eight', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '九', pinyinTone: 'jiǔ', pinyinPlain: 'jiu', meaningFr: 'neuf', meaningEn: 'nine', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '十', pinyinTone: 'shí', pinyinPlain: 'shi', meaningFr: 'dix', meaningEn: 'ten', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '零', pinyinTone: 'líng', pinyinPlain: 'ling', meaningFr: 'zéro', meaningEn: 'zero', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },

  // ── Classificateurs ──────────────────────────────────────────────────────
  { simplified: '个', pinyinTone: 'gè', pinyinPlain: 'ge', meaningFr: 'classificateur général', meaningEn: 'general measure word', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '岁', pinyinTone: 'suì', pinyinPlain: 'sui', meaningFr: 'an (âge)', meaningEn: 'years old', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '本', pinyinTone: 'běn', pinyinPlain: 'ben', meaningFr: 'classif. livres', meaningEn: 'measure word for books', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '块', pinyinTone: 'kuài', pinyinPlain: 'kuai', meaningFr: 'yuan / morceau', meaningEn: 'yuan / piece', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '些', pinyinTone: 'xiē', pinyinPlain: 'xie', meaningFr: 'quelques', meaningEn: 'some / a few', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },

  // ── Famille / personnes ──────────────────────────────────────────────────
  { simplified: '爸爸', pinyinTone: 'bàba', pinyinPlain: 'baba', meaningFr: 'papa', meaningEn: 'dad', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '妈妈', pinyinTone: 'māma', pinyinPlain: 'mama', meaningFr: 'maman', meaningEn: 'mom', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '儿子', pinyinTone: 'érzi', pinyinPlain: 'erzi', meaningFr: 'fils', meaningEn: 'son', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '女儿', pinyinTone: 'nǚ’ér', pinyinPlain: 'nver', meaningFr: 'fille', meaningEn: 'daughter', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '先生', pinyinTone: 'xiānsheng', pinyinPlain: 'xiansheng', meaningFr: 'monsieur', meaningEn: 'mister / sir', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '小姐', pinyinTone: 'xiǎojie', pinyinPlain: 'xiaojie', meaningFr: 'mademoiselle', meaningEn: 'miss', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '老师', pinyinTone: 'lǎoshī', pinyinPlain: 'laoshi', meaningFr: 'professeur', meaningEn: 'teacher', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '学生', pinyinTone: 'xuésheng', pinyinPlain: 'xuesheng', meaningFr: 'étudiant', meaningEn: 'student', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '同学', pinyinTone: 'tóngxué', pinyinPlain: 'tongxue', meaningFr: 'camarade de classe', meaningEn: 'classmate', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '朋友', pinyinTone: 'péngyou', pinyinPlain: 'pengyou', meaningFr: 'ami', meaningEn: 'friend', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '医生', pinyinTone: 'yīshēng', pinyinPlain: 'yisheng', meaningFr: 'médecin', meaningEn: 'doctor', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },

  // ── Temps ────────────────────────────────────────────────────────────────
  { simplified: '今天', pinyinTone: 'jīntiān', pinyinPlain: 'jintian', meaningFr: "aujourd'hui", meaningEn: 'today', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '明天', pinyinTone: 'míngtiān', pinyinPlain: 'mingtian', meaningFr: 'demain', meaningEn: 'tomorrow', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '昨天', pinyinTone: 'zuótiān', pinyinPlain: 'zuotian', meaningFr: 'hier', meaningEn: 'yesterday', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '上午', pinyinTone: 'shàngwǔ', pinyinPlain: 'shangwu', meaningFr: 'matin', meaningEn: 'morning', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '中午', pinyinTone: 'zhōngwǔ', pinyinPlain: 'zhongwu', meaningFr: 'midi', meaningEn: 'noon', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '下午', pinyinTone: 'xiàwǔ', pinyinPlain: 'xiawu', meaningFr: 'après-midi', meaningEn: 'afternoon', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '现在', pinyinTone: 'xiànzài', pinyinPlain: 'xianzai', meaningFr: 'maintenant', meaningEn: 'now', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '年', pinyinTone: 'nián', pinyinPlain: 'nian', meaningFr: 'année', meaningEn: 'year', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '月', pinyinTone: 'yuè', pinyinPlain: 'yue', meaningFr: 'mois', meaningEn: 'month', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '日', pinyinTone: 'rì', pinyinPlain: 'ri', meaningFr: 'jour', meaningEn: 'day', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '星期', pinyinTone: 'xīngqī', pinyinPlain: 'xingqi', meaningFr: 'semaine', meaningEn: 'week', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '点', pinyinTone: 'diǎn', pinyinPlain: 'dian', meaningFr: 'heure (horloge)', meaningEn: "o'clock", partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Temps', hskLevel: L },
  { simplified: '分钟', pinyinTone: 'fēnzhōng', pinyinPlain: 'fenzhong', meaningFr: 'minute', meaningEn: 'minute', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },

  // ── Nourriture ───────────────────────────────────────────────────────────
  { simplified: '水', pinyinTone: 'shuǐ', pinyinPlain: 'shui', meaningFr: 'eau', meaningEn: 'water', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '茶', pinyinTone: 'chá', pinyinPlain: 'cha', meaningFr: 'thé', meaningEn: 'tea', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '米饭', pinyinTone: 'mǐfàn', pinyinPlain: 'mifan', meaningFr: 'riz cuit', meaningEn: 'cooked rice', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '菜', pinyinTone: 'cài', pinyinPlain: 'cai', meaningFr: 'plat / légume', meaningEn: 'dish / vegetable', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '水果', pinyinTone: 'shuǐguǒ', pinyinPlain: 'shuiguo', meaningFr: 'fruit', meaningEn: 'fruit', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '苹果', pinyinTone: 'píngguǒ', pinyinPlain: 'pingguo', meaningFr: 'pomme', meaningEn: 'apple', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },

  // ── Lieux ────────────────────────────────────────────────────────────────
  { simplified: '家', pinyinTone: 'jiā', pinyinPlain: 'jia', meaningFr: 'maison / famille', meaningEn: 'home / family', partOfSpeech: PartOfSpeech.NOUN, theme: 'Maison', hskLevel: L },
  { simplified: '学校', pinyinTone: 'xuéxiào', pinyinPlain: 'xuexiao', meaningFr: 'école', meaningEn: 'school', partOfSpeech: PartOfSpeech.NOUN, theme: 'École', hskLevel: L },
  { simplified: '饭店', pinyinTone: 'fàndiàn', pinyinPlain: 'fandian', meaningFr: 'restaurant / hôtel', meaningEn: 'restaurant / hotel', partOfSpeech: PartOfSpeech.NOUN, theme: 'Lieux', hskLevel: L },
  { simplified: '商店', pinyinTone: 'shāngdiàn', pinyinPlain: 'shangdian', meaningFr: 'magasin', meaningEn: 'shop', partOfSpeech: PartOfSpeech.NOUN, theme: 'Lieux', hskLevel: L },
  { simplified: '医院', pinyinTone: 'yīyuàn', pinyinPlain: 'yiyuan', meaningFr: 'hôpital', meaningEn: 'hospital', partOfSpeech: PartOfSpeech.NOUN, theme: 'Lieux', hskLevel: L },
  { simplified: '火车站', pinyinTone: 'huǒchēzhàn', pinyinPlain: 'huochezhan', meaningFr: 'gare', meaningEn: 'train station', partOfSpeech: PartOfSpeech.NOUN, theme: 'Lieux', hskLevel: L },
  { simplified: '中国', pinyinTone: 'Zhōngguó', pinyinPlain: 'zhongguo', meaningFr: 'Chine', meaningEn: 'China', partOfSpeech: PartOfSpeech.PROPER_NOUN, theme: 'Pays et langues', hskLevel: L },
  { simplified: '北京', pinyinTone: 'Běijīng', pinyinPlain: 'beijing', meaningFr: 'Pékin', meaningEn: 'Beijing', partOfSpeech: PartOfSpeech.PROPER_NOUN, theme: 'Pays et langues', hskLevel: L },

  // ── Maison / objets ──────────────────────────────────────────────────────
  { simplified: '桌子', pinyinTone: 'zhuōzi', pinyinPlain: 'zhuozi', meaningFr: 'table', meaningEn: 'table', partOfSpeech: PartOfSpeech.NOUN, theme: 'Maison', hskLevel: L },
  { simplified: '椅子', pinyinTone: 'yǐzi', pinyinPlain: 'yizi', meaningFr: 'chaise', meaningEn: 'chair', partOfSpeech: PartOfSpeech.NOUN, theme: 'Maison', hskLevel: L },
  { simplified: '杯子', pinyinTone: 'bēizi', pinyinPlain: 'beizi', meaningFr: 'tasse / verre', meaningEn: 'cup / glass', partOfSpeech: PartOfSpeech.NOUN, theme: 'Maison', hskLevel: L },
  { simplified: '电视', pinyinTone: 'diànshì', pinyinPlain: 'dianshi', meaningFr: 'télévision', meaningEn: 'television', partOfSpeech: PartOfSpeech.NOUN, theme: 'Technologie', hskLevel: L },
  { simplified: '电脑', pinyinTone: 'diànnǎo', pinyinPlain: 'diannao', meaningFr: 'ordinateur', meaningEn: 'computer', partOfSpeech: PartOfSpeech.NOUN, theme: 'Technologie', hskLevel: L },
  { simplified: '电影', pinyinTone: 'diànyǐng', pinyinPlain: 'dianying', meaningFr: 'film', meaningEn: 'movie', partOfSpeech: PartOfSpeech.NOUN, theme: 'Loisirs', hskLevel: L },
  { simplified: '书', pinyinTone: 'shū', pinyinPlain: 'shu', meaningFr: 'livre', meaningEn: 'book', partOfSpeech: PartOfSpeech.NOUN, theme: 'École', hskLevel: L },
  { simplified: '汽车', pinyinTone: 'qìchē', pinyinPlain: 'qiche', meaningFr: 'voiture', meaningEn: 'car', partOfSpeech: PartOfSpeech.NOUN, theme: 'Transport', hskLevel: L },
  { simplified: '飞机', pinyinTone: 'fēijī', pinyinPlain: 'feiji', meaningFr: 'avion', meaningEn: 'airplane', partOfSpeech: PartOfSpeech.NOUN, theme: 'Transport', hskLevel: L },
  { simplified: '出租车', pinyinTone: 'chūzūchē', pinyinPlain: 'chuzuche', meaningFr: 'taxi', meaningEn: 'taxi', partOfSpeech: PartOfSpeech.NOUN, theme: 'Transport', hskLevel: L },
  { simplified: '钱', pinyinTone: 'qián', pinyinPlain: 'qian', meaningFr: 'argent', meaningEn: 'money', partOfSpeech: PartOfSpeech.NOUN, theme: 'Argent', hskLevel: L },
  { simplified: '衣服', pinyinTone: 'yīfu', pinyinPlain: 'yifu', meaningFr: 'vêtement', meaningEn: 'clothing', partOfSpeech: PartOfSpeech.NOUN, theme: 'Vêtements', hskLevel: L },
  { simplified: '字', pinyinTone: 'zì', pinyinPlain: 'zi', meaningFr: 'caractère', meaningEn: 'character', partOfSpeech: PartOfSpeech.NOUN, theme: 'École', hskLevel: L },
  { simplified: '名字', pinyinTone: 'míngzi', pinyinPlain: 'mingzi', meaningFr: 'prénom', meaningEn: 'name', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },

  // ── Animaux / météo ──────────────────────────────────────────────────────
  { simplified: '猫', pinyinTone: 'māo', pinyinPlain: 'mao', meaningFr: 'chat', meaningEn: 'cat', partOfSpeech: PartOfSpeech.NOUN, theme: 'Animaux', hskLevel: L },
  { simplified: '狗', pinyinTone: 'gǒu', pinyinPlain: 'gou', meaningFr: 'chien', meaningEn: 'dog', partOfSpeech: PartOfSpeech.NOUN, theme: 'Animaux', hskLevel: L },
  { simplified: '天气', pinyinTone: 'tiānqì', pinyinPlain: 'tianqi', meaningFr: 'météo', meaningEn: 'weather', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nature', hskLevel: L },
  { simplified: '下雨', pinyinTone: 'xià yǔ', pinyinPlain: 'xia yu', meaningFr: 'pleuvoir', meaningEn: 'to rain', partOfSpeech: PartOfSpeech.VERB, theme: 'Nature', hskLevel: L },

  // ── Verbes courants ──────────────────────────────────────────────────────
  { simplified: '是', pinyinTone: 'shì', pinyinPlain: 'shi', meaningFr: 'être', meaningEn: 'to be', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '有', pinyinTone: 'yǒu', pinyinPlain: 'you', meaningFr: 'avoir', meaningEn: 'to have', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '叫', pinyinTone: 'jiào', pinyinPlain: 'jiao', meaningFr: "s'appeler", meaningEn: 'to be called', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '去', pinyinTone: 'qù', pinyinPlain: 'qu', meaningFr: 'aller', meaningEn: 'to go', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '来', pinyinTone: 'lái', pinyinPlain: 'lai', meaningFr: 'venir', meaningEn: 'to come', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '回', pinyinTone: 'huí', pinyinPlain: 'hui', meaningFr: 'retourner', meaningEn: 'to return', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '吃', pinyinTone: 'chī', pinyinPlain: 'chi', meaningFr: 'manger', meaningEn: 'to eat', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '喝', pinyinTone: 'hē', pinyinPlain: 'he', meaningFr: 'boire', meaningEn: 'to drink', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '说', pinyinTone: 'shuō', pinyinPlain: 'shuo', meaningFr: 'dire / parler', meaningEn: 'to say', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '看', pinyinTone: 'kàn', pinyinPlain: 'kan', meaningFr: 'regarder / lire', meaningEn: 'to look / read', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '听', pinyinTone: 'tīng', pinyinPlain: 'ting', meaningFr: 'écouter', meaningEn: 'to listen', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '读', pinyinTone: 'dú', pinyinPlain: 'du', meaningFr: 'lire', meaningEn: 'to read', partOfSpeech: PartOfSpeech.VERB, theme: 'École', hskLevel: L },
  { simplified: '写', pinyinTone: 'xiě', pinyinPlain: 'xie', meaningFr: 'écrire', meaningEn: 'to write', partOfSpeech: PartOfSpeech.VERB, theme: 'École', hskLevel: L },
  { simplified: '想', pinyinTone: 'xiǎng', pinyinPlain: 'xiang', meaningFr: 'penser / vouloir', meaningEn: 'to want / think', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '认识', pinyinTone: 'rènshi', pinyinPlain: 'renshi', meaningFr: 'connaître', meaningEn: 'to know (a person)', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '知道', pinyinTone: 'zhīdào', pinyinPlain: 'zhidao', meaningFr: 'savoir', meaningEn: 'to know', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '喜欢', pinyinTone: 'xǐhuan', pinyinPlain: 'xihuan', meaningFr: 'aimer', meaningEn: 'to like', partOfSpeech: PartOfSpeech.VERB, theme: 'Émotions', hskLevel: L },
  { simplified: '爱', pinyinTone: 'ài', pinyinPlain: 'ai', meaningFr: 'aimer (amour)', meaningEn: 'to love', partOfSpeech: PartOfSpeech.VERB, theme: 'Émotions', hskLevel: L },
  { simplified: '做', pinyinTone: 'zuò', pinyinPlain: 'zuo', meaningFr: 'faire', meaningEn: 'to do / make', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '工作', pinyinTone: 'gōngzuò', pinyinPlain: 'gongzuo', meaningFr: 'travailler', meaningEn: 'to work', partOfSpeech: PartOfSpeech.VERB, theme: 'Travail', hskLevel: L },
  { simplified: '学习', pinyinTone: 'xuéxí', pinyinPlain: 'xuexi', meaningFr: 'étudier', meaningEn: 'to study', partOfSpeech: PartOfSpeech.VERB, theme: 'École', hskLevel: L },
  { simplified: '住', pinyinTone: 'zhù', pinyinPlain: 'zhu', meaningFr: 'habiter', meaningEn: 'to live', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '睡觉', pinyinTone: 'shuìjiào', pinyinPlain: 'shuijiao', meaningFr: 'dormir', meaningEn: 'to sleep', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '坐', pinyinTone: 'zuò', pinyinPlain: 'zuo', meaningFr: "s'asseoir / prendre (moyen de transport)", meaningEn: 'to sit / take', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '开', pinyinTone: 'kāi', pinyinPlain: 'kai', meaningFr: 'ouvrir / conduire', meaningEn: 'to open / drive', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '打电话', pinyinTone: 'dǎ diànhuà', pinyinPlain: 'da dianhua', meaningFr: 'téléphoner', meaningEn: 'to make a phone call', partOfSpeech: PartOfSpeech.VERB, theme: 'Communication', hskLevel: L },
  { simplified: '买', pinyinTone: 'mǎi', pinyinPlain: 'mai', meaningFr: 'acheter', meaningEn: 'to buy', partOfSpeech: PartOfSpeech.VERB, theme: 'Argent', hskLevel: L },
  { simplified: '请问', pinyinTone: 'qǐngwèn', pinyinPlain: 'qingwen', meaningFr: 'puis-je demander', meaningEn: 'excuse me', partOfSpeech: PartOfSpeech.EXPRESSION, theme: 'Salutations', hskLevel: L },
  { simplified: '会', pinyinTone: 'huì', pinyinPlain: 'hui', meaningFr: 'savoir (faire) / pouvoir', meaningEn: 'can / will', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '能', pinyinTone: 'néng', pinyinPlain: 'neng', meaningFr: 'pouvoir', meaningEn: 'can / be able to', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },

  // ── Adjectifs ────────────────────────────────────────────────────────────
  { simplified: '好', pinyinTone: 'hǎo', pinyinPlain: 'hao', meaningFr: 'bon', meaningEn: 'good', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '大', pinyinTone: 'dà', pinyinPlain: 'da', meaningFr: 'grand', meaningEn: 'big', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '小', pinyinTone: 'xiǎo', pinyinPlain: 'xiao', meaningFr: 'petit', meaningEn: 'small', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '多', pinyinTone: 'duō', pinyinPlain: 'duo', meaningFr: 'beaucoup', meaningEn: 'many', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '少', pinyinTone: 'shǎo', pinyinPlain: 'shao', meaningFr: 'peu', meaningEn: 'few', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '冷', pinyinTone: 'lěng', pinyinPlain: 'leng', meaningFr: 'froid', meaningEn: 'cold', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '热', pinyinTone: 'rè', pinyinPlain: 're', meaningFr: 'chaud', meaningEn: 'hot', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '高兴', pinyinTone: 'gāoxìng', pinyinPlain: 'gaoxing', meaningFr: 'content', meaningEn: 'happy', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Émotions', hskLevel: L },
  { simplified: '漂亮', pinyinTone: 'piàoliang', pinyinPlain: 'piaoliang', meaningFr: 'joli', meaningEn: 'pretty', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },

  // ── Adverbes ─────────────────────────────────────────────────────────────
  { simplified: '不', pinyinTone: 'bù', pinyinPlain: 'bu', meaningFr: 'ne pas', meaningEn: 'not', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '没', pinyinTone: 'méi', pinyinPlain: 'mei', meaningFr: 'ne pas (avoir)', meaningEn: 'not (have)', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '很', pinyinTone: 'hěn', pinyinPlain: 'hen', meaningFr: 'très', meaningEn: 'very', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '太', pinyinTone: 'tài', pinyinPlain: 'tai', meaningFr: 'trop', meaningEn: 'too', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '都', pinyinTone: 'dōu', pinyinPlain: 'dou', meaningFr: 'tous', meaningEn: 'all', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '也', pinyinTone: 'yě', pinyinPlain: 'ye', meaningFr: 'aussi', meaningEn: 'also', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },

  // ── Particules ───────────────────────────────────────────────────────────
  { simplified: '的', pinyinTone: 'de', pinyinPlain: 'de', meaningFr: 'particule possessive', meaningEn: 'possessive particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },
  { simplified: '了', pinyinTone: 'le', pinyinPlain: 'le', meaningFr: 'particule accomplie', meaningEn: 'completed action particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },
  { simplified: '吗', pinyinTone: 'ma', pinyinPlain: 'ma', meaningFr: 'particule interrogative', meaningEn: 'question particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },
  { simplified: '呢', pinyinTone: 'ne', pinyinPlain: 'ne', meaningFr: 'particule (et toi ?)', meaningEn: 'particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },

  // ── Prépositions / direction ─────────────────────────────────────────────
  { simplified: '在', pinyinTone: 'zài', pinyinPlain: 'zai', meaningFr: 'à / être à', meaningEn: 'at / in', partOfSpeech: PartOfSpeech.PREPOSITION, theme: 'Direction', hskLevel: L },
  { simplified: '上', pinyinTone: 'shàng', pinyinPlain: 'shang', meaningFr: 'sur / monter', meaningEn: 'on / up', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '下', pinyinTone: 'xià', pinyinPlain: 'xia', meaningFr: 'sous / descendre', meaningEn: 'under / down', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '前面', pinyinTone: 'qiánmiàn', pinyinPlain: 'qianmian', meaningFr: 'devant', meaningEn: 'in front', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '后面', pinyinTone: 'hòumiàn', pinyinPlain: 'houmian', meaningFr: 'derrière', meaningEn: 'behind', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '里', pinyinTone: 'lǐ', pinyinPlain: 'li', meaningFr: 'dans', meaningEn: 'inside', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },

  // ── Pays / langues ───────────────────────────────────────────────────────
  { simplified: '汉语', pinyinTone: 'Hànyǔ', pinyinPlain: 'hanyu', meaningFr: 'chinois (mandarin)', meaningEn: 'Chinese language', partOfSpeech: PartOfSpeech.NOUN, theme: 'Pays et langues', hskLevel: L },
];
