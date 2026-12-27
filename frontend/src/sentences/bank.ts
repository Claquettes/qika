/**
 * The grammar bank: which words go together, and how each one behaves in French.
 * A noun carries its classifier, a verb the nouns it accepts, so that every combination is correct.
 */
export type Noun = {
  /** Family used to match verbs, adjectives and places. */
  tag: 'food' | 'drink' | 'read' | 'watch' | 'study' | 'listen' | 'homework' | 'characters' | 'goods' | 'pet' | 'person'
  zh: string
  fr: string
  plural: string
  feminine: boolean
  /** How French says it without a number: « du thé », « des pommes », « des nouilles », « la télé ». */
  kind: 'mass' | 'count' | 'plural' | 'definite' | 'definite-plural'
  classifier?: string
  /** Set when the classifier is a container: « un verre de », « deux verres de ». */
  measure?: string
}

const NOUNS: Record<Noun['tag'], string> = {
  food: `
    苹果 f count 个 pomme|西瓜 f count 个 pastèque|鸡蛋 m count 个 œuf|香蕉 f count 个 banane|西红柿 f count 个 tomate
    土豆 f count 个 pomme de terre/pommes de terre|包子 m count 个 petit pain farci/petits pains farcis
    蛋糕 m count 个 gâteau/gâteaux|饼干 m count 块 biscuit|糖 m count 块 bonbon|饺子 m count 个 ravioli
    水果 m count - fruit|蔬菜 m count - légume|葡萄 m mass - raisin|米饭 m mass 碗:bol riz|面条 f plural 碗:bol nouilles
    羊肉 m mass - mouton|牛肉 m mass - bœuf|肉 f mass - viande|鱼 m mass 条 poisson|面包 m mass 个 pain
    巧克力 m mass 块:morceau chocolat|豆腐 m mass 块:morceau tofu`,
  drink: `
    水 f mass 杯:verre eau|茶 m mass 杯:tasse thé|咖啡 m mass 杯:tasse café|牛奶 m mass 杯:verre lait
    果汁 m mass 杯:verre jus de fruits|啤酒 f mass 瓶:bouteille bière|汤 f mass 碗:bol soupe`,
  read: `书 m count 本 livre|小说 m count 本 roman|杂志 m count 本 magazine|报纸 m count 份 journal/journaux`,
  watch: `
    电影 m count 部 film|照片 f count 张 photo|电视 f definite - télé|新闻 f definite-plural - informations`,
  study: `汉语 m definite - chinois|历史 f definite - histoire|数学 f definite-plural - mathématiques`,
  listen: `音乐 f mass - musique`,
  homework: `作业 m definite-plural - devoirs`,
  characters: `汉字 m count 个 caractère chinois/caractères chinois`,
  goods: `
    衣服 m count 件 vêtement|衬衫 f count 件 chemise|裤子 m count 条 pantalon|裙子 f count 条 jupe
    帽子 m count 个 chapeau/chapeaux|伞 m count 把 parapluie|自行车 m count 辆 vélo|手机 m count 个 téléphone
    手表 f count 块 montre|电脑 m count 台 ordinateur|杯子 f count 个 tasse|椅子 f count 把 chaise
    桌子 f count 张 table|礼物 m count 个 cadeau/cadeaux|票 m count 张 billet|词典 m count 本 dictionnaire
    花 f count - fleur|药 m count - médicament|铅笔 m count - crayon|眼镜 f plural - lunettes`,
  pet: `狗 m count 只 chien|猫 m count 只 chat`,
  person: `
    朋友 m count 个 ami|孩子 m count 个 enfant|哥哥 m count 个 grand frère/grands frères
    姐姐 f count 个 grande sœur/grandes sœurs|弟弟 m count 个 petit frère/petits frères
    妹妹 f count 个 petite sœur/petites sœurs`,
}

const rows = (text: string) => text.trim().split(/\s*[|\n]\s*/)

export const nouns: Noun[] = Object.entries(NOUNS).flatMap(([tag, text]) =>
  rows(text).map((row) => {
    const [zh, gender, kind, counter, ...french] = row.split(' ')
    const [fr, plural] = french.join(' ').split('/')
    const [classifier, measure] = counter.split(':')
    const isPlural = kind === 'plural' || kind === 'definite-plural'
    return {
      tag: tag as Noun['tag'],
      zh,
      fr,
      plural: plural ?? (isPlural || fr.endsWith('s') ? fr : `${fr}s`),
      feminine: gender === 'f',
      kind: kind as Noun['kind'],
      classifier: classifier === '-' ? undefined : classifier,
      measure,
    }
  }),
)

// --- Verbs -----------------------------------------------------------------------
export type Verb = { inf: string; present: string[]; past: string }

/** Present in the order je, tu, il, nous, vous, ils. */
const verb = (inf: string, present: string, past: string): Verb => ({ inf, present: present.split(' '), past })
const regular = (inf: string): Verb => {
  const root = inf.slice(0, -2)
  const soft = root.endsWith('g') ? `${root}e` : root
  return verb(inf, `${root}e ${root}es ${root}e ${soft}ons ${root}ez ${root}ent`, `${root}é`)
}

export const AVOIR = 'ai as a avons avez ont'.split(' ')
export const ETRE = 'suis es est sommes êtes sont'.split(' ')
export const aller = verb('aller', 'vais vas va allons allez vont', 'allé')
export const aimer = regular('aimer')
const faire = verb('faire', 'fais fais fait faisons faites font', 'fait')
const jouer = regular('jouer')

/** A verb and the families of nouns it takes. */
export const transitives: { zh: string; verb: Verb; takes: Noun['tag'][] }[] = [
  { zh: '吃', verb: regular('manger'), takes: ['food'] },
  { zh: '喝', verb: verb('boire', 'bois bois boit buvons buvez boivent', 'bu'), takes: ['drink'] },
  { zh: '买', verb: verb('acheter', 'achète achètes achète achetons achetez achètent', 'acheté'), takes: ['food', 'drink', 'read', 'goods'] },
  { zh: '卖', verb: verb('vendre', 'vends vends vend vendons vendez vendent', 'vendu'), takes: ['food', 'read', 'goods'] },
  { zh: '看', verb: verb('lire', 'lis lis lit lisons lisez lisent', 'lu'), takes: ['read'] },
  { zh: '看', verb: regular('regarder'), takes: ['watch'] },
  { zh: '学习', verb: regular('étudier'), takes: ['study'] },
  { zh: '听', verb: regular('écouter'), takes: ['listen'] },
  { zh: '做', verb: faire, takes: ['homework'] },
  { zh: '写', verb: verb('écrire', 'écris écris écrit écrivons écrivez écrivent', 'écrit'), takes: ['characters'] },
  { zh: '画', verb: regular('dessiner'), takes: ['pet'] },
]

/** Whole actions. `skill`: can follow 会 (« savoir nager »). `still`: makes no sense with a place. */
export type Activity = { zh: string[]; verb: Verb; rest?: string; negRest?: string; skill?: boolean; still?: boolean; etre?: boolean }
export const activities: Activity[] = [
  { zh: ['睡觉'], verb: verb('dormir', 'dors dors dort dormons dormez dorment', 'dormi') },
  { zh: ['工作'], verb: regular('travailler') },
  { zh: ['跳舞'], verb: regular('danser'), skill: true },
  { zh: ['唱歌'], verb: regular('chanter'), skill: true },
  { zh: ['游泳'], verb: regular('nager'), skill: true },
  { zh: ['跑步'], verb: verb('courir', 'cours cours court courons courez courent', 'couru') },
  { zh: ['运动'], verb: faire, rest: 'du sport', negRest: 'de sport' },
  { zh: ['打篮球'], verb: jouer, rest: 'au basket', skill: true },
  { zh: ['踢足球'], verb: jouer, rest: 'au football', skill: true },
  { zh: ['打电话'], verb: regular('téléphoner'), still: true },
  { zh: ['爬山'], verb: faire, rest: 'de la randonnée', negRest: 'de randonnée', still: true },
  { zh: ['上网'], verb: aller, rest: 'sur Internet', etre: true },
  { zh: ['聊天'], verb: regular('discuter') },
  { zh: ['做饭'], verb: faire, rest: 'la cuisine', skill: true },
  { zh: ['开车'], verb: verb('conduire', 'conduis conduis conduit conduisons conduisez conduisent', 'conduit'), skill: true, still: true },
  { zh: ['说', '汉语'], verb: regular('parler'), rest: 'chinois', skill: true },
  { zh: ['旅游'], verb: regular('voyager'), still: true },
  { zh: ['回家'], verb: regular('rentrer'), rest: 'à la maison', still: true, etre: true },
]

/** Verbs that come before another verb. */
export const modals = [
  { zh: '想', present: 'veux veux veut voulons voulez veulent', link: '', negative: true },
  { zh: '能', present: 'peux peux peut pouvons pouvez peuvent', link: '', negative: true },
  { zh: '可以', present: 'peux peux peut pouvons pouvez peuvent', link: '', negative: false },
  { zh: '应该', present: 'dois dois doit devons devez doivent', link: '', negative: true },
  { zh: '必须', present: 'dois dois doit devons devez doivent', link: 'absolument ', negative: false },
  { zh: '打算', present: 'compte comptes compte comptons comptez comptent', link: '', negative: true },
].map((m) => ({ ...m, present: m.present.split(' ') }))

// --- People ----------------------------------------------------------------------
export type Person = {
  zh: string[]
  fr: string
  /** After « avec » or « que ». */
  tonic: string
  /** Index in a conjugation. */
  index: number
  feminine: boolean
  /** 我 and 你: French agreements would guess a gender, they are avoided. */
  unknownGender: boolean
  pronoun: boolean
}

const person = (zh: string, fr: string, index = 2, feminine = false, tonic?: string): Person => ({
  zh: zh.split(' '),
  fr,
  tonic: tonic ?? fr,
  index,
  feminine,
  unknownGender: index < 2,
  pronoun: tonic !== undefined,
})

export const people: Person[] = [
  person('我', 'je', 0, false, 'moi'),
  person('你', 'tu', 1, false, 'toi'),
  person('他', 'il', 2, false, 'lui'),
  person('她', 'elle', 2, true, 'elle'),
  person('我们', 'nous', 3, false, 'nous'),
  person('他们', 'ils', 5, false, 'eux'),
  person('妈妈', 'maman', 2, true),
  person('爸爸', 'papa'),
  person('老师', 'le professeur'),
  person('医生', 'le médecin'),
  person('我 朋友', 'mon ami'),
  person('我 同学', 'mon camarade'),
  person('我 女儿', 'ma fille', 2, true),
  person('我 儿子', 'mon fils'),
  person('学生们', 'les élèves', 5),
  person('姐姐', 'ma grande sœur', 2, true),
  person('哥哥', 'mon grand frère'),
  person('弟弟', 'mon petit frère'),
  person('妹妹', 'ma petite sœur', 2, true),
  person('我 丈夫', 'mon mari'),
  person('我 妻子', 'ma femme', 2, true),
  person('孩子们', 'les enfants', 5),
  person('服务员', 'le serveur'),
  person('爷爷', 'mon grand-père'),
  person('奶奶', 'ma grand-mère', 2, true),
  person('叔叔', 'mon oncle'),
  person('阿姨', 'ma tante', 2, true),
  person('邻居', 'le voisin'),
  person('经理', 'le directeur'),
  person('司机', 'le chauffeur'),
  person('校长', 'le proviseur'),
  person('护士', 'l’infirmière', 2, true),
  person('律师', 'l’avocat'),
  person('警察', 'le policier'),
]

export const jobs = [
  ['老师', 'professeur', 'professeur'],
  ['医生', 'médecin', 'médecin'],
  ['学生', 'étudiant', 'étudiante'],
  ['服务员', 'serveur', 'serveuse'],
  ['司机', 'chauffeur', 'chauffeur'],
  ['经理', 'directeur', 'directrice'],
  ['护士', 'infirmier', 'infirmière'],
  ['律师', 'avocat', 'avocate'],
  ['记者', 'journaliste', 'journaliste'],
  ['演员', 'acteur', 'actrice'],
  ['警察', 'policier', 'policière'],
]

// --- Places and moments ----------------------------------------------------------
export const places = [
  ['学校', 'à l’école'],
  ['医院', 'à l’hôpital'],
  ['商店', 'au magasin'],
  ['饭店', 'au restaurant'],
  ['北京', 'à Pékin'],
  ['中国', 'en Chine'],
  ['公司', 'au bureau'],
  ['机场', 'à l’aéroport'],
  ['宾馆', 'à l’hôtel'],
  ['火车站', 'à la gare'],
  ['图书馆', 'à la bibliothèque'],
  ['公园', 'au parc'],
  ['超市', 'au supermarché'],
  ['银行', 'à la banque'],
]
/** Only after 在: « aller à la maison » is another verb, 回家. */
export const indoors = [
  ['家', 'à la maison'],
  ['教室', 'dans la salle de classe'],
  ['房间', 'dans la chambre'],
  ['花园', 'dans le jardin'],
  ['厨房', 'dans la cuisine'],
]
export const surfaces = [
  ['桌子', '上', 'sur la table'],
  ['椅子', '上', 'sur la chaise'],
]
export const rooms = [
  ['房间', '里', 'dans la chambre'],
  ['教室', '里', 'dans la salle de classe'],
  ['商店', '里', 'dans le magasin'],
  ['学校', '里', 'dans l’école'],
  ['公园', '里', 'dans le parc'],
  ['办公室', '里', 'dans le bureau'],
  ['花园', '里', 'dans le jardin'],
]

export type Moment = { zh: string[]; fr: string }
const moments = (text: string): Moment[] =>
  rows(text).map((row) => {
    const [zh, fr] = row.split(' = ')
    return { zh: zh.split(' '), fr }
  })

export const past = moments(`
  昨天 = hier|昨天 上午 = hier matin|昨天 下午 = hier après-midi|昨天 晚上 = hier soir|今天 上午 = ce matin
  上 个 星期 = la semaine dernière|上 个 月 = le mois dernier|去年 = l’année dernière`)
export const future = moments(`
  明天 = demain|明天 上午 = demain matin|明天 下午 = demain après-midi|明天 晚上 = demain soir|今天 晚上 = ce soir
  下 个 星期 = la semaine prochaine|下 个 月 = le mois prochain|明年 = l’année prochaine|这 个 周末 = ce week-end`)
export const habit = moments(`
  每 天 = tous les jours|每 天 早上 = tous les matins|每 天 晚上 = tous les soirs|每 个 星期 = toutes les semaines
  晚上 = le soir|早上 = le matin|周末 = le week-end|上午 = le matin|下午 = l’après-midi`)

// --- Descriptions ----------------------------------------------------------------
export type Adjective = {
  zh: string
  m: string
  f: string
  /** « trop » and « plus … que » only sound right with some of them. */
  tooMuch?: boolean
  compare?: boolean
  /** 有意思 is negated differently, and some do not change in the plural. */
  noNegative?: boolean
  invariable?: boolean
  /** A state that can hold for a day: « aujourd’hui, il est fatigué ». */
  passing?: boolean
  takes: (Noun['tag'] | 'someone')[]
}
export const adjectives: Adjective[] = [
  { zh: '大', m: 'grand', f: 'grande', tooMuch: true, compare: true, takes: ['goods', 'pet'] },
  { zh: '小', m: 'petit', f: 'petite', tooMuch: true, compare: true, takes: ['goods', 'pet'] },
  { zh: '贵', m: 'cher', f: 'chère', tooMuch: true, compare: true, takes: ['food', 'drink', 'read', 'goods'] },
  { zh: '便宜', m: 'bon marché', f: 'bon marché', invariable: true, takes: ['food', 'drink', 'read', 'goods'] },
  { zh: '新', m: 'neuf', f: 'neuve', takes: ['goods'] },
  { zh: '旧', m: 'vieux', f: 'vieille', tooMuch: true, takes: ['goods', 'read'] },
  { zh: '漂亮', m: 'joli', f: 'jolie', compare: true, takes: ['goods', 'pet'] },
  { zh: '干净', m: 'propre', f: 'propre', takes: ['goods'] },
  { zh: '好吃', m: 'bon', f: 'bonne', takes: ['food'] },
  { zh: '甜', m: 'sucré', f: 'sucrée', tooMuch: true, takes: ['drink'] },
  { zh: '好喝', m: 'bon', f: 'bonne', takes: ['drink'] },
  { zh: '有意思', m: 'intéressant', f: 'intéressante', compare: true, noNegative: true, takes: ['read'] },
  { zh: '难', m: 'difficile', f: 'difficile', tooMuch: true, compare: true, takes: ['read'] },
  { zh: '可爱', m: 'mignon', f: 'mignonne', compare: true, takes: ['pet', 'someone'] },
  { zh: '高', m: 'grand', f: 'grande', compare: true, takes: ['someone'] },
  { zh: '忙', passing: true, m: 'occupé', f: 'occupée', tooMuch: true, takes: ['someone'] },
  { zh: '累', passing: true, m: 'fatigué', f: 'fatiguée', tooMuch: true, takes: ['someone'] },
  { zh: '高兴', passing: true, m: 'content', f: 'contente', takes: ['someone'] },
  { zh: '年轻', m: 'jeune', f: 'jeune', tooMuch: true, compare: true, takes: ['someone'] },
  { zh: '聪明', m: 'intelligent', f: 'intelligente', compare: true, takes: ['someone'] },
  { zh: '热情', m: 'chaleureux', f: 'chaleureuse', takes: ['someone'] },
  { zh: '难过', passing: true, m: 'triste', f: 'triste', takes: ['someone'] },
  { zh: '生气', passing: true, m: 'en colère', f: 'en colère', invariable: true, takes: ['someone'] },
  { zh: '健康', m: 'en bonne santé', f: 'en bonne santé', invariable: true, takes: ['someone'] },
]

export const degrees = [
  ['很', ''],
  ['非常', 'très '],
  ['真', 'vraiment '],
  ['比较', 'assez '],
  ['特别', 'particulièrement '],
]

/** « Il court très vite »: verb, how, and the French for both. */
const parler = regular('parler')
export const manners: { zh: string; how: string; verb: Verb; fr: string }[] = [
  { zh: '唱', how: '好', verb: regular('chanter'), fr: 'très bien' },
  { zh: '跳', how: '好', verb: regular('danser'), fr: 'très bien' },
  { zh: '跑', how: '快', verb: verb('courir', 'cours cours court courons courez courent', 'couru'), fr: 'très vite' },
  { zh: '游', how: '快', verb: regular('nager'), fr: 'très vite' },
  { zh: '说', how: '快', verb: parler, fr: 'très vite' },
  { zh: '说', how: '慢', verb: parler, fr: 'très lentement' },
  { zh: '写', how: '慢', verb: verb('écrire', 'écris écris écrit écrivons écrivez écrivent', 'écrit'), fr: 'très lentement' },
  { zh: '吃', how: '少', verb: regular('manger'), fr: 'très peu' },
  { zh: '吃', how: '快', verb: regular('manger'), fr: 'très vite' },
  { zh: '来', how: '早', verb: verb('venir', 'viens viens vient venons venez viennent', 'venu'), fr: 'très tôt' },
]

export const numbers = [
  ['一', 'un'],
  ['两', 'deux'],
  ['三', 'trois'],
  ['四', 'quatre'],
  ['五', 'cinq'],
  ['六', 'six'],
  ['十', 'dix'],
]
