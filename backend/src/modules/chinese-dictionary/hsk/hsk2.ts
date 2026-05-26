import { HskLevel, PartOfSpeech } from '../../database/entities/enums';
import { HskEntry } from './types';

const L = HskLevel.HSK2;

export const HSK2_ENTRIES: HskEntry[] = [
  // ── Pronoms & interrogation ──────────────────────────────────────────────
  { simplified: '它', pinyinTone: 'tā', pinyinPlain: 'ta', meaningFr: 'il / elle (animal/objet)', meaningEn: 'it', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '每', pinyinTone: 'měi', pinyinPlain: 'mei', meaningFr: 'chaque', meaningEn: 'every', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '别人', pinyinTone: 'biérén', pinyinPlain: 'bieren', meaningFr: 'autrui', meaningEn: 'other people', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '大家', pinyinTone: 'dàjiā', pinyinPlain: 'dajia', meaningFr: 'tout le monde', meaningEn: 'everyone', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '自己', pinyinTone: 'zìjǐ', pinyinPlain: 'ziji', meaningFr: 'soi-même', meaningEn: 'oneself', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '为什么', pinyinTone: 'wèi shénme', pinyinPlain: 'wei shenme', meaningFr: 'pourquoi', meaningEn: 'why', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '怎么', pinyinTone: 'zěnme', pinyinPlain: 'zenme', meaningFr: 'comment', meaningEn: 'how', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '怎么样', pinyinTone: 'zěnmeyàng', pinyinPlain: 'zenmeyang', meaningFr: 'comment ça va', meaningEn: 'how about', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Pronoms', hskLevel: L },
  { simplified: '多少', pinyinTone: 'duōshao', pinyinPlain: 'duoshao', meaningFr: 'combien', meaningEn: 'how many', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Nombres', hskLevel: L },
  { simplified: '几', pinyinTone: 'jǐ', pinyinPlain: 'ji', meaningFr: 'combien (petit nombre)', meaningEn: 'how many (few)', partOfSpeech: PartOfSpeech.PRONOUN, theme: 'Nombres', hskLevel: L },

  // ── Nombres / classificateurs ───────────────────────────────────────────
  { simplified: '百', pinyinTone: 'bǎi', pinyinPlain: 'bai', meaningFr: 'cent', meaningEn: 'hundred', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '千', pinyinTone: 'qiān', pinyinPlain: 'qian', meaningFr: 'mille', meaningEn: 'thousand', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '两', pinyinTone: 'liǎng', pinyinPlain: 'liang', meaningFr: 'deux (quantité)', meaningEn: 'two (quantity)', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '第一', pinyinTone: 'dì-yī', pinyinPlain: 'di yi', meaningFr: 'premier', meaningEn: 'first', partOfSpeech: PartOfSpeech.NUMBER, theme: 'Nombres', hskLevel: L },
  { simplified: '次', pinyinTone: 'cì', pinyinPlain: 'ci', meaningFr: 'fois', meaningEn: 'time / occurrence', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '只', pinyinTone: 'zhī', pinyinPlain: 'zhi', meaningFr: 'classif. animaux', meaningEn: 'measure word (animals)', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '件', pinyinTone: 'jiàn', pinyinPlain: 'jian', meaningFr: 'classif. vêtements/affaires', meaningEn: 'measure word (items)', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '张', pinyinTone: 'zhāng', pinyinPlain: 'zhang', meaningFr: 'classif. feuilles plates', meaningEn: 'measure word (flat objects)', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },
  { simplified: '位', pinyinTone: 'wèi', pinyinPlain: 'wei', meaningFr: 'classif. personnes (poli)', meaningEn: 'measure word (polite, person)', partOfSpeech: PartOfSpeech.MEASURE_WORD, theme: 'Classificateurs', hskLevel: L },

  // ── Temps ────────────────────────────────────────────────────────────────
  { simplified: '早上', pinyinTone: 'zǎoshang', pinyinPlain: 'zaoshang', meaningFr: 'matin (tôt)', meaningEn: 'early morning', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '晚上', pinyinTone: 'wǎnshang', pinyinPlain: 'wanshang', meaningFr: 'soir', meaningEn: 'evening', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '小时', pinyinTone: 'xiǎoshí', pinyinPlain: 'xiaoshi', meaningFr: 'heure (durée)', meaningEn: 'hour', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '时间', pinyinTone: 'shíjiān', pinyinPlain: 'shijian', meaningFr: 'temps', meaningEn: 'time', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '去年', pinyinTone: 'qùnián', pinyinPlain: 'qunian', meaningFr: 'année dernière', meaningEn: 'last year', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '号', pinyinTone: 'hào', pinyinPlain: 'hao', meaningFr: 'date / numéro', meaningEn: 'date / number', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '现在', pinyinTone: 'xiànzài', pinyinPlain: 'xianzai', meaningFr: 'maintenant', meaningEn: 'now', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '以后', pinyinTone: 'yǐhòu', pinyinPlain: 'yihou', meaningFr: 'après', meaningEn: 'after', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '以前', pinyinTone: 'yǐqián', pinyinPlain: 'yiqian', meaningFr: 'avant', meaningEn: 'before', partOfSpeech: PartOfSpeech.NOUN, theme: 'Temps', hskLevel: L },
  { simplified: '正在', pinyinTone: 'zhèngzài', pinyinPlain: 'zhengzai', meaningFr: 'en train de', meaningEn: 'in the middle of', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Temps', hskLevel: L },

  // ── Famille / personnes ──────────────────────────────────────────────────
  { simplified: '哥哥', pinyinTone: 'gēge', pinyinPlain: 'gege', meaningFr: 'grand frère', meaningEn: 'older brother', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '姐姐', pinyinTone: 'jiějie', pinyinPlain: 'jiejie', meaningFr: 'grande sœur', meaningEn: 'older sister', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '弟弟', pinyinTone: 'dìdi', pinyinPlain: 'didi', meaningFr: 'petit frère', meaningEn: 'younger brother', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '妹妹', pinyinTone: 'mèimei', pinyinPlain: 'meimei', meaningFr: 'petite sœur', meaningEn: 'younger sister', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },
  { simplified: '男人', pinyinTone: 'nánrén', pinyinPlain: 'nanren', meaningFr: 'homme', meaningEn: 'man', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '女人', pinyinTone: 'nǚrén', pinyinPlain: 'nvren', meaningFr: 'femme', meaningEn: 'woman', partOfSpeech: PartOfSpeech.NOUN, theme: 'Personnes', hskLevel: L },
  { simplified: '孩子', pinyinTone: 'háizi', pinyinPlain: 'haizi', meaningFr: 'enfant', meaningEn: 'child', partOfSpeech: PartOfSpeech.NOUN, theme: 'Famille', hskLevel: L },

  // ── Nourriture ───────────────────────────────────────────────────────────
  { simplified: '牛奶', pinyinTone: 'niúnǎi', pinyinPlain: 'niunai', meaningFr: 'lait', meaningEn: 'milk', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '咖啡', pinyinTone: 'kāfēi', pinyinPlain: 'kafei', meaningFr: 'café', meaningEn: 'coffee', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '鸡蛋', pinyinTone: 'jīdàn', pinyinPlain: 'jidan', meaningFr: 'œuf', meaningEn: 'egg', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '羊肉', pinyinTone: 'yángròu', pinyinPlain: 'yangrou', meaningFr: 'mouton', meaningEn: 'mutton', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '鱼', pinyinTone: 'yú', pinyinPlain: 'yu', meaningFr: 'poisson', meaningEn: 'fish', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '面条', pinyinTone: 'miàntiáo', pinyinPlain: 'miantiao', meaningFr: 'nouilles', meaningEn: 'noodles', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '西瓜', pinyinTone: 'xīguā', pinyinPlain: 'xigua', meaningFr: 'pastèque', meaningEn: 'watermelon', partOfSpeech: PartOfSpeech.NOUN, theme: 'Nourriture', hskLevel: L },
  { simplified: '吃饭', pinyinTone: 'chī fàn', pinyinPlain: 'chi fan', meaningFr: 'prendre un repas', meaningEn: 'to eat a meal', partOfSpeech: PartOfSpeech.VERB, theme: 'Nourriture', hskLevel: L },

  // ── Lieux ────────────────────────────────────────────────────────────────
  { simplified: '宾馆', pinyinTone: 'bīnguǎn', pinyinPlain: 'binguan', meaningFr: 'hôtel', meaningEn: 'hotel', partOfSpeech: PartOfSpeech.NOUN, theme: 'Lieux', hskLevel: L },
  { simplified: '机场', pinyinTone: 'jīchǎng', pinyinPlain: 'jichang', meaningFr: 'aéroport', meaningEn: 'airport', partOfSpeech: PartOfSpeech.NOUN, theme: 'Lieux', hskLevel: L },
  { simplified: '教室', pinyinTone: 'jiàoshì', pinyinPlain: 'jiaoshi', meaningFr: 'salle de classe', meaningEn: 'classroom', partOfSpeech: PartOfSpeech.NOUN, theme: 'École', hskLevel: L },
  { simplified: '房间', pinyinTone: 'fángjiān', pinyinPlain: 'fangjian', meaningFr: 'chambre / pièce', meaningEn: 'room', partOfSpeech: PartOfSpeech.NOUN, theme: 'Maison', hskLevel: L },
  { simplified: '门', pinyinTone: 'mén', pinyinPlain: 'men', meaningFr: 'porte', meaningEn: 'door', partOfSpeech: PartOfSpeech.NOUN, theme: 'Maison', hskLevel: L },
  { simplified: '路', pinyinTone: 'lù', pinyinPlain: 'lu', meaningFr: 'route', meaningEn: 'road', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '公司', pinyinTone: 'gōngsī', pinyinPlain: 'gongsi', meaningFr: 'entreprise', meaningEn: 'company', partOfSpeech: PartOfSpeech.NOUN, theme: 'Travail', hskLevel: L },

  // ── Transport ────────────────────────────────────────────────────────────
  { simplified: '公共汽车', pinyinTone: 'gōnggòng qìchē', pinyinPlain: 'gonggong qiche', meaningFr: 'bus', meaningEn: 'bus', partOfSpeech: PartOfSpeech.NOUN, theme: 'Transport', hskLevel: L },
  { simplified: '自行车', pinyinTone: 'zìxíngchē', pinyinPlain: 'zixingche', meaningFr: 'vélo', meaningEn: 'bicycle', partOfSpeech: PartOfSpeech.NOUN, theme: 'Transport', hskLevel: L },
  { simplified: '走', pinyinTone: 'zǒu', pinyinPlain: 'zou', meaningFr: 'marcher / partir', meaningEn: 'to walk / leave', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '跑步', pinyinTone: 'pǎobù', pinyinPlain: 'paobu', meaningFr: 'courir', meaningEn: 'to run', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },

  // ── Vêtements / couleurs ─────────────────────────────────────────────────
  { simplified: '颜色', pinyinTone: 'yánsè', pinyinPlain: 'yanse', meaningFr: 'couleur', meaningEn: 'color', partOfSpeech: PartOfSpeech.NOUN, theme: 'Couleurs', hskLevel: L },
  { simplified: '白', pinyinTone: 'bái', pinyinPlain: 'bai', meaningFr: 'blanc', meaningEn: 'white', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Couleurs', hskLevel: L },
  { simplified: '黑', pinyinTone: 'hēi', pinyinPlain: 'hei', meaningFr: 'noir', meaningEn: 'black', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Couleurs', hskLevel: L },
  { simplified: '红', pinyinTone: 'hóng', pinyinPlain: 'hong', meaningFr: 'rouge', meaningEn: 'red', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Couleurs', hskLevel: L },

  // ── Corps / santé ────────────────────────────────────────────────────────
  { simplified: '眼睛', pinyinTone: 'yǎnjing', pinyinPlain: 'yanjing', meaningFr: 'yeux', meaningEn: 'eyes', partOfSpeech: PartOfSpeech.NOUN, theme: 'Corps', hskLevel: L },
  { simplified: '身体', pinyinTone: 'shēntǐ', pinyinPlain: 'shenti', meaningFr: 'corps', meaningEn: 'body', partOfSpeech: PartOfSpeech.NOUN, theme: 'Corps', hskLevel: L },
  { simplified: '生病', pinyinTone: 'shēngbìng', pinyinPlain: 'shengbing', meaningFr: 'tomber malade', meaningEn: 'to get sick', partOfSpeech: PartOfSpeech.VERB, theme: 'Santé', hskLevel: L },
  { simplified: '药', pinyinTone: 'yào', pinyinPlain: 'yao', meaningFr: 'médicament', meaningEn: 'medicine', partOfSpeech: PartOfSpeech.NOUN, theme: 'Santé', hskLevel: L },

  // ── Loisirs ──────────────────────────────────────────────────────────────
  { simplified: '玩', pinyinTone: 'wán', pinyinPlain: 'wan', meaningFr: 'jouer', meaningEn: 'to play', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },
  { simplified: '游泳', pinyinTone: 'yóuyǒng', pinyinPlain: 'youyong', meaningFr: 'nager', meaningEn: 'to swim', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },
  { simplified: '踢足球', pinyinTone: 'tī zúqiú', pinyinPlain: 'ti zuqiu', meaningFr: 'jouer au football', meaningEn: 'to play soccer', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },
  { simplified: '打篮球', pinyinTone: 'dǎ lánqiú', pinyinPlain: 'da lanqiu', meaningFr: 'jouer au basket', meaningEn: 'to play basketball', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },
  { simplified: '唱歌', pinyinTone: 'chàng gē', pinyinPlain: 'chang ge', meaningFr: 'chanter', meaningEn: 'to sing', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },
  { simplified: '跳舞', pinyinTone: 'tiàowǔ', pinyinPlain: 'tiaowu', meaningFr: 'danser', meaningEn: 'to dance', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },
  { simplified: '旅游', pinyinTone: 'lǚyóu', pinyinPlain: 'lvyou', meaningFr: 'voyager', meaningEn: 'to travel', partOfSpeech: PartOfSpeech.VERB, theme: 'Loisirs', hskLevel: L },

  // ── Verbes courants ──────────────────────────────────────────────────────
  { simplified: '懂', pinyinTone: 'dǒng', pinyinPlain: 'dong', meaningFr: 'comprendre', meaningEn: 'to understand', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '让', pinyinTone: 'ràng', pinyinPlain: 'rang', meaningFr: 'laisser / faire', meaningEn: 'to let', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '介绍', pinyinTone: 'jièshào', pinyinPlain: 'jieshao', meaningFr: 'présenter', meaningEn: 'to introduce', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '帮助', pinyinTone: 'bāngzhù', pinyinPlain: 'bangzhu', meaningFr: 'aider', meaningEn: 'to help', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '考试', pinyinTone: 'kǎoshì', pinyinPlain: 'kaoshi', meaningFr: 'examen', meaningEn: 'exam', partOfSpeech: PartOfSpeech.NOUN, theme: 'École', hskLevel: L },
  { simplified: '回答', pinyinTone: 'huídá', pinyinPlain: 'huida', meaningFr: 'répondre', meaningEn: 'to answer', partOfSpeech: PartOfSpeech.VERB, theme: 'Communication', hskLevel: L },
  { simplified: '问', pinyinTone: 'wèn', pinyinPlain: 'wen', meaningFr: 'demander', meaningEn: 'to ask', partOfSpeech: PartOfSpeech.VERB, theme: 'Communication', hskLevel: L },
  { simplified: '问题', pinyinTone: 'wèntí', pinyinPlain: 'wenti', meaningFr: 'question / problème', meaningEn: 'question / problem', partOfSpeech: PartOfSpeech.NOUN, theme: 'Communication', hskLevel: L },
  { simplified: '告诉', pinyinTone: 'gàosu', pinyinPlain: 'gaosu', meaningFr: 'informer / dire', meaningEn: 'to tell', partOfSpeech: PartOfSpeech.VERB, theme: 'Communication', hskLevel: L },
  { simplified: '准备', pinyinTone: 'zhǔnbèi', pinyinPlain: 'zhunbei', meaningFr: 'préparer', meaningEn: 'to prepare', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '开始', pinyinTone: 'kāishǐ', pinyinPlain: 'kaishi', meaningFr: 'commencer', meaningEn: 'to start', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '完', pinyinTone: 'wán', pinyinPlain: 'wan', meaningFr: 'finir', meaningEn: 'to finish', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '到', pinyinTone: 'dào', pinyinPlain: 'dao', meaningFr: 'arriver / jusqu’à', meaningEn: 'to arrive / to', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '送', pinyinTone: 'sòng', pinyinPlain: 'song', meaningFr: 'offrir / accompagner', meaningEn: 'to give / send off', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '找', pinyinTone: 'zhǎo', pinyinPlain: 'zhao', meaningFr: 'chercher', meaningEn: 'to look for', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '等', pinyinTone: 'děng', pinyinPlain: 'deng', meaningFr: 'attendre', meaningEn: 'to wait', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '穿', pinyinTone: 'chuān', pinyinPlain: 'chuan', meaningFr: 'porter (vêtement)', meaningEn: 'to wear', partOfSpeech: PartOfSpeech.VERB, theme: 'Vêtements', hskLevel: L },
  { simplified: '洗', pinyinTone: 'xǐ', pinyinPlain: 'xi', meaningFr: 'laver', meaningEn: 'to wash', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '给', pinyinTone: 'gěi', pinyinPlain: 'gei', meaningFr: 'donner / à', meaningEn: 'to give / to', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '上班', pinyinTone: 'shàngbān', pinyinPlain: 'shangban', meaningFr: 'aller au travail', meaningEn: 'to go to work', partOfSpeech: PartOfSpeech.VERB, theme: 'Travail', hskLevel: L },

  // ── Auxiliaires / modaux ────────────────────────────────────────────────
  { simplified: '可以', pinyinTone: 'kěyǐ', pinyinPlain: 'keyi', meaningFr: 'pouvoir / OK', meaningEn: 'can / may', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },
  { simplified: '要', pinyinTone: 'yào', pinyinPlain: 'yao', meaningFr: 'vouloir / devoir', meaningEn: 'to want / will', partOfSpeech: PartOfSpeech.VERB, theme: 'Verbes courants', hskLevel: L },

  // ── Adjectifs ────────────────────────────────────────────────────────────
  { simplified: '快', pinyinTone: 'kuài', pinyinPlain: 'kuai', meaningFr: 'rapide', meaningEn: 'fast', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '慢', pinyinTone: 'màn', pinyinPlain: 'man', meaningFr: 'lent', meaningEn: 'slow', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '新', pinyinTone: 'xīn', pinyinPlain: 'xin', meaningFr: 'nouveau', meaningEn: 'new', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '远', pinyinTone: 'yuǎn', pinyinPlain: 'yuan', meaningFr: 'loin', meaningEn: 'far', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Direction', hskLevel: L },
  { simplified: '近', pinyinTone: 'jìn', pinyinPlain: 'jin', meaningFr: 'proche', meaningEn: 'near', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Direction', hskLevel: L },
  { simplified: '贵', pinyinTone: 'guì', pinyinPlain: 'gui', meaningFr: 'cher', meaningEn: 'expensive', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Argent', hskLevel: L },
  { simplified: '便宜', pinyinTone: 'piányi', pinyinPlain: 'pianyi', meaningFr: 'bon marché', meaningEn: 'cheap', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Argent', hskLevel: L },
  { simplified: '高', pinyinTone: 'gāo', pinyinPlain: 'gao', meaningFr: 'haut / grand', meaningEn: 'tall', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '长', pinyinTone: 'cháng', pinyinPlain: 'chang', meaningFr: 'long', meaningEn: 'long', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '忙', pinyinTone: 'máng', pinyinPlain: 'mang', meaningFr: 'occupé', meaningEn: 'busy', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '累', pinyinTone: 'lèi', pinyinPlain: 'lei', meaningFr: 'fatigué', meaningEn: 'tired', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Émotions', hskLevel: L },
  { simplified: '错', pinyinTone: 'cuò', pinyinPlain: 'cuo', meaningFr: 'faux', meaningEn: 'wrong', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '对', pinyinTone: 'duì', pinyinPlain: 'dui', meaningFr: 'juste / envers', meaningEn: 'right / to', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Adjectifs', hskLevel: L },
  { simplified: '晴', pinyinTone: 'qíng', pinyinPlain: 'qing', meaningFr: 'ensoleillé', meaningEn: 'sunny', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Nature', hskLevel: L },
  { simplified: '阴', pinyinTone: 'yīn', pinyinPlain: 'yin', meaningFr: 'nuageux', meaningEn: 'cloudy', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Nature', hskLevel: L },

  // ── Adverbes ─────────────────────────────────────────────────────────────
  { simplified: '已经', pinyinTone: 'yǐjīng', pinyinPlain: 'yijing', meaningFr: 'déjà', meaningEn: 'already', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '一起', pinyinTone: 'yìqǐ', pinyinPlain: 'yiqi', meaningFr: 'ensemble', meaningEn: 'together', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '再', pinyinTone: 'zài', pinyinPlain: 'zai', meaningFr: 'encore', meaningEn: 'again', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '最', pinyinTone: 'zuì', pinyinPlain: 'zui', meaningFr: 'le plus', meaningEn: 'most', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '真', pinyinTone: 'zhēn', pinyinPlain: 'zhen', meaningFr: 'vraiment', meaningEn: 'really', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '一点儿', pinyinTone: 'yìdiǎnr', pinyinPlain: 'yidianr', meaningFr: 'un peu', meaningEn: 'a little', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '非常', pinyinTone: 'fēicháng', pinyinPlain: 'feichang', meaningFr: 'extrêmement', meaningEn: 'extremely', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '别', pinyinTone: 'bié', pinyinPlain: 'bie', meaningFr: 'ne… pas (interdiction)', meaningEn: "don't", partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },

  // ── Particules / conjonctions ────────────────────────────────────────────
  { simplified: '吧', pinyinTone: 'ba', pinyinPlain: 'ba', meaningFr: 'particule de suggestion', meaningEn: 'suggestion particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },
  { simplified: '过', pinyinTone: 'guò', pinyinPlain: 'guo', meaningFr: 'particule expérience', meaningEn: 'experiential particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },
  { simplified: '着', pinyinTone: 'zhe', pinyinPlain: 'zhe', meaningFr: 'particule continue', meaningEn: 'continuous particle', partOfSpeech: PartOfSpeech.PARTICLE, theme: 'Particules', hskLevel: L },
  { simplified: '因为', pinyinTone: 'yīnwèi', pinyinPlain: 'yinwei', meaningFr: 'parce que', meaningEn: 'because', partOfSpeech: PartOfSpeech.CONJUNCTION, theme: 'Particules', hskLevel: L },
  { simplified: '所以', pinyinTone: 'suǒyǐ', pinyinPlain: 'suoyi', meaningFr: 'donc', meaningEn: 'so', partOfSpeech: PartOfSpeech.CONJUNCTION, theme: 'Particules', hskLevel: L },
  { simplified: '但是', pinyinTone: 'dànshì', pinyinPlain: 'danshi', meaningFr: 'mais', meaningEn: 'but', partOfSpeech: PartOfSpeech.CONJUNCTION, theme: 'Particules', hskLevel: L },
  { simplified: '虽然', pinyinTone: 'suīrán', pinyinPlain: 'suiran', meaningFr: 'bien que', meaningEn: 'although', partOfSpeech: PartOfSpeech.CONJUNCTION, theme: 'Particules', hskLevel: L },
  { simplified: '还是', pinyinTone: 'háishi', pinyinPlain: 'haishi', meaningFr: 'ou bien', meaningEn: 'or', partOfSpeech: PartOfSpeech.CONJUNCTION, theme: 'Particules', hskLevel: L },
  { simplified: '或者', pinyinTone: 'huòzhě', pinyinPlain: 'huozhe', meaningFr: 'ou', meaningEn: 'or', partOfSpeech: PartOfSpeech.CONJUNCTION, theme: 'Particules', hskLevel: L },

  // ── Prépositions ─────────────────────────────────────────────────────────
  { simplified: '从', pinyinTone: 'cóng', pinyinPlain: 'cong', meaningFr: 'depuis / de', meaningEn: 'from', partOfSpeech: PartOfSpeech.PREPOSITION, theme: 'Direction', hskLevel: L },
  { simplified: '向', pinyinTone: 'xiàng', pinyinPlain: 'xiang', meaningFr: 'vers', meaningEn: 'towards', partOfSpeech: PartOfSpeech.PREPOSITION, theme: 'Direction', hskLevel: L },
  { simplified: '离', pinyinTone: 'lí', pinyinPlain: 'li', meaningFr: 'à distance de', meaningEn: 'away from', partOfSpeech: PartOfSpeech.PREPOSITION, theme: 'Direction', hskLevel: L },
  { simplified: '比', pinyinTone: 'bǐ', pinyinPlain: 'bi', meaningFr: 'par rapport à', meaningEn: 'compared with', partOfSpeech: PartOfSpeech.PREPOSITION, theme: 'Adverbes', hskLevel: L },
  { simplified: '右边', pinyinTone: 'yòubian', pinyinPlain: 'youbian', meaningFr: 'côté droit', meaningEn: 'right side', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '左边', pinyinTone: 'zuǒbian', pinyinPlain: 'zuobian', meaningFr: 'côté gauche', meaningEn: 'left side', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },
  { simplified: '外', pinyinTone: 'wài', pinyinPlain: 'wai', meaningFr: 'dehors', meaningEn: 'outside', partOfSpeech: PartOfSpeech.NOUN, theme: 'Direction', hskLevel: L },

  // ── Argent / quotidien ───────────────────────────────────────────────────
  { simplified: '便宜', pinyinTone: 'piányi', pinyinPlain: 'pianyi', meaningFr: 'bon marché', meaningEn: 'cheap', partOfSpeech: PartOfSpeech.ADJECTIVE, theme: 'Argent', hskLevel: L },
  { simplified: '票', pinyinTone: 'piào', pinyinPlain: 'piao', meaningFr: 'billet', meaningEn: 'ticket', partOfSpeech: PartOfSpeech.NOUN, theme: 'Argent', hskLevel: L },
  { simplified: '生日', pinyinTone: 'shēngrì', pinyinPlain: 'shengri', meaningFr: 'anniversaire', meaningEn: 'birthday', partOfSpeech: PartOfSpeech.NOUN, theme: 'Loisirs', hskLevel: L },
  { simplified: '事情', pinyinTone: 'shìqing', pinyinPlain: 'shiqing', meaningFr: 'affaire / chose', meaningEn: 'matter', partOfSpeech: PartOfSpeech.NOUN, theme: 'Verbes courants', hskLevel: L },
  { simplified: '可能', pinyinTone: 'kěnéng', pinyinPlain: 'keneng', meaningFr: 'peut-être', meaningEn: 'maybe', partOfSpeech: PartOfSpeech.ADVERB, theme: 'Adverbes', hskLevel: L },
  { simplified: '希望', pinyinTone: 'xīwàng', pinyinPlain: 'xiwang', meaningFr: 'espérer', meaningEn: 'to hope', partOfSpeech: PartOfSpeech.VERB, theme: 'Émotions', hskLevel: L },
  { simplified: '觉得', pinyinTone: 'juéde', pinyinPlain: 'juede', meaningFr: 'penser / trouver', meaningEn: 'to feel / think', partOfSpeech: PartOfSpeech.VERB, theme: 'Émotions', hskLevel: L },

  // ── Communication / langues ─────────────────────────────────────────────
  { simplified: '英语', pinyinTone: 'Yīngyǔ', pinyinPlain: 'yingyu', meaningFr: 'anglais', meaningEn: 'English', partOfSpeech: PartOfSpeech.NOUN, theme: 'Pays et langues', hskLevel: L },
];
