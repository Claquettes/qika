import {
  activities, adjectives, aimer, aller, AVOIR, degrees, ETRE, future, habit, indoors, jobs, manners,
  modals, nouns, numbers, past, people, places, rooms, surfaces, transitives,
} from './bank'
import type { Adjective, Moment, Noun, Person } from './bank'
import { lookup } from './lexicon'

export type Sentence = {
  id: string
  /** Chinese words and punctuation, in order. */
  words: string[]
  simplified: string
  pinyinTone: string
  meaning: string
}

/** « time + subject + rest » in Chinese, and the same in French with the time left apart. */
type Clause = { subject: string[]; rest: string[]; fr: string; time?: Moment }
type Draft = { zh: string[]; fr: string }
/** `kind` names the structure, to vary them inside a session. */
type Drawn = Draft & { kind: string }

const PUNCTUATION: Record<string, string> = { '，': ',', '。': '.', '？': '?' }

// --- French ----------------------------------------------------------------------
const elide = (text: string) =>
  text
    .replace(/(^|[\s’])(je|ne|de|que|le|la) (?=[aeiouyâàéèêëîïôûœh])/gi, (_, before: string, word: string) =>
      `${before}${word.slice(0, -1)}’`)
    .replace(/(^|\s)si (?=ils?\s)/gi, (_, before: string) => `${before}s’`)

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(' ')
const isPlural = (noun: Noun) => noun.kind === 'plural' || noun.kind === 'definite-plural'
const startsWithVowel = (text: string) => /^[aeiouyâàéèêëîïôûœh]/i.test(text)

const definite = (noun: Noun) =>
  isPlural(noun) || noun.kind === 'count'
    ? `les ${noun.plural}`
    : `${noun.feminine ? 'la' : 'le'} ${noun.fr}`

/** « du thé », « de l’eau », « des pommes », « la télé » */
function some(noun: Noun) {
  if (noun.kind === 'definite' || noun.kind === 'definite-plural') return definite(noun)
  if (noun.kind !== 'mass') return `des ${noun.plural}`
  if (startsWithVowel(noun.fr)) return `de l’${noun.fr}`
  return noun.feminine ? `de la ${noun.fr}` : `du ${noun.fr}`
}

/** After a negation: « pas de thé », « pas de pommes », but « pas la télé ». */
const none = (noun: Noun) =>
  noun.kind === 'definite' || noun.kind === 'definite-plural'
    ? definite(noun)
    : `de ${noun.kind === 'mass' ? noun.fr : noun.plural}`

const demonstrative = (noun: Noun) => {
  if (isPlural(noun)) return `ces ${noun.plural}`
  if (noun.feminine) return `cette ${noun.fr}`
  return `${startsWithVowel(noun.fr) ? 'cet' : 'ce'} ${noun.fr}`
}

const agree = (adjective: Adjective, feminine: boolean, plural: boolean) => {
  const word = feminine ? adjective.f : adjective.m
  return plural && !adjective.invariable && !/[sx]$/.test(word) ? `${word}s` : word
}

/** Only third persons and « nous » reach it, see `Person.unknownGender`. */
const participle = (word: string, who: Person) =>
  `${word}${who.feminine ? 'e' : ''}${who.index > 2 ? 's' : ''}`

const CONTAINERS: Record<string, { plural: string; feminine: boolean }> = {
  verre: { plural: 'verres', feminine: false },
  bol: { plural: 'bols', feminine: false },
  morceau: { plural: 'morceaux', feminine: false },
  tasse: { plural: 'tasses', feminine: true },
  bouteille: { plural: 'bouteilles', feminine: true },
}

// --- Generator -------------------------------------------------------------------
/** Thrown when a structure does not fit the level: another one is drawn. */
class Retry extends Error {}

function createGrammar(level: number, random: () => number) {
  const known = (words: string[]) => words.every((word) => lookup(word).level <= level)
  const chance = (p: number) => random() < p
  const pick = <T>(list: readonly T[]): T => {
    if (list.length === 0) throw new Retry()
    return list[Math.floor(random() * list.length)]
  }
  const pickRow = (list: string[][], words = 1) => pick(list.filter((row) => known(row.slice(0, words))))
  const maybe = <T>(p: number, make: () => T): T | undefined => (chance(p) ? make() : undefined)

  const pickMoment = (list: Moment[]) => pick(list.filter((m) => known(m.zh)))
  const someone = (filter: (p: Person) => boolean = () => true) =>
    pick(people.filter((p) => known(p.zh) && filter(p)))
  const pickNoun = (tags: readonly string[], filter: (n: Noun) => boolean = () => true) =>
    pick(nouns.filter((n) => tags.includes(n.tag) && known([n.zh]) && filter(n)))

  /** 三个苹果, « trois pommes »; 两杯茶, « deux tasses de thé » */
  function counted(noun: Noun): Draft {
    if (!noun.classifier) throw new Retry()
    const [zh, fr] = pickRow(numbers)
    const one = zh === '一'
    const container = noun.measure && CONTAINERS[noun.measure]
    const number = one ? ((container ? container.feminine : noun.feminine) ? 'une' : 'un') : fr
    const what = container
      ? `${one ? noun.measure : container.plural} de ${isPlural(noun) ? noun.plural : noun.fr}`
      : one
        ? noun.fr
        : noun.plural
    return { zh: [zh, noun.classifier, noun.zh], fr: `${number} ${what}` }
  }

  const aLittle = (noun: Noun): Draft => {
    if (noun.kind !== 'mass') throw new Retry()
    return { zh: ['一点儿', noun.zh], fr: `un peu de ${noun.fr}` }
  }

  /** Something to do: a verb with its object, or a whole activity. */
  function deed() {
    if (chance(0.3)) {
      const a = pick(activities.filter((x) => known(x.zh)))
      return {
        zh: a.zh, verb: a.verb, some: a.rest ?? '', none: a.negRest ?? a.rest ?? '',
        still: a.still, etre: a.etre, noun: undefined,
      }
    }
    const t = pick(transitives.filter((x) => known([x.zh])))
    const noun = pickNoun(t.takes)
    return { zh: [t.zh, noun.zh], verb: t.verb, some: some(noun), none: none(noun), still: false, etre: false, noun }
  }

  /** « à la bibliothèque avec mon frère » */
  function setting(who: Person, still = false): Draft & { place: boolean } {
    const zh: string[] = []
    let withWhom = ''
    let where = ''
    if (level > 1 && chance(0.35)) {
      const other = someone((p) => p !== who && !p.zh.includes('你') && (who.index === 2 ? p.index !== 5 : !p.pronoun))
      zh.push('和', ...other.zh, '一起')
      withWhom = `avec ${other.tonic}`
    }
    if (!still && chance(0.4)) {
      const [place, fr] = pickRow([...places, ...indoors])
      zh.push('在', place)
      where = fr
    }
    return { zh, fr: join(withWhom, where), place: where !== '' }
  }

  const deny = (word: string) => `ne ${word} pas`

  // --- Clauses -------------------------------------------------------------------
  const habitual = (who: Person): Clause => {
    const d = deed()
    const s = setting(who, d.still)
    const time = maybe(0.45, () => pickMoment(habit))
    const [adv, frAdv] =
      !time && chance(0.4)
        ? pickRow([['也', 'aussi'], ['经常', 'souvent'], ['总是', 'toujours']])
        : ['', '']
    return {
      subject: who.zh,
      rest: [...(adv ? [adv] : []), ...s.zh, ...d.zh],
      fr: join(who.fr, d.verb.present[who.index], frAdv, d.some, s.fr),
      time,
    }
  }

  const refusal = (who: Person): Clause => {
    const d = deed()
    const s = setting(who, d.still)
    return {
      subject: who.zh,
      rest: ['不', ...s.zh, ...d.zh],
      fr: join(who.fr, deny(d.verb.present[who.index]), d.none, s.fr),
    }
  }

  const ongoing = (who: Person): Clause => {
    const d = deed()
    if (d.zh[0] === '回家') throw new Retry()
    return {
      subject: who.zh,
      rest: [pick(level > 1 ? ['在', '正在'] : ['在']), ...d.zh],
      fr: join(who.fr, ETRE[who.index], 'en train de', d.verb.inf, d.some),
      time: maybe(0.4, () => ({ zh: ['现在'], fr: 'en ce moment' })),
    }
  }

  const wish = (who: Person): Clause => {
    const m = pick(modals.filter((x) => known([x.zh])))
    const d = deed()
    const s = setting(who, d.still)
    const negative = m.negative && chance(0.25)
    const verb = m.present[who.index]
    return {
      subject: who.zh,
      rest: [...(negative ? ['不'] : []), m.zh, ...s.zh, ...d.zh],
      fr: join(who.fr, negative ? deny(verb) : verb, `${m.link}${d.verb.inf}`, negative ? d.none : d.some, s.fr),
      time: maybe(0.4, () => pickMoment(future)),
    }
  }

  const plan = (who: Person): Clause => {
    if (level < 2) throw new Retry()
    const d = deed()
    const s = setting(who, d.still)
    return {
      subject: who.zh,
      rest: ['要', ...s.zh, ...d.zh],
      fr: join(who.fr, aller.present[who.index], d.verb.inf, d.some, s.fr),
      time: pickMoment(future),
    }
  }

  const skill = (who: Person): Clause => {
    const a = pick(activities.filter((x) => x.skill && known(x.zh)))
    const negative = chance(0.35)
    const know = 'sais sais sait savons savez savent'.split(' ')[who.index]
    return {
      subject: who.zh,
      rest: [...(negative ? ['不'] : []), '会', ...a.zh],
      fr: join(who.fr, negative ? deny(know) : know, a.verb.inf, a.rest),
    }
  }

  const done = (who: Person): Clause => {
    const t = pick(transitives.filter((x) => known([x.zh])))
    const noun = pickNoun(t.takes, (n) => !n.kind.startsWith('definite'))
    const amount = noun.kind === 'mass' && chance(0.4) ? aLittle(noun) : counted(noun)
    const s = setting(who)
    return {
      subject: who.zh,
      rest: [...s.zh, t.zh, '了', ...amount.zh],
      fr: join(who.fr, AVOIR[who.index], t.verb.past, amount.fr, s.fr),
      time: maybe(0.6, () => pickMoment(past)),
    }
  }

  const notDone = (who: Person): Clause => {
    const d = deed()
    if (d.etre && who.unknownGender) throw new Retry()
    const s = setting(who, d.still)
    return {
      subject: who.zh,
      rest: ['没', ...s.zh, ...d.zh],
      fr: join(
        who.fr,
        deny((d.etre ? ETRE : AVOIR)[who.index]),
        d.etre ? participle(d.verb.past, who) : d.verb.past,
        d.none,
        s.fr,
      ),
      time: maybe(0.5, () => pickMoment(past)),
    }
  }

  const experience = (who: Person): Clause => {
    const t = pick(transitives.filter((x) => known([x.zh]) && !x.takes.includes('homework')))
    const noun = pickNoun(t.takes)
    const never = chance(0.4)
    const [place, where] = !never && chance(0.4) ? pickRow(places) : ['', '']
    return {
      subject: who.zh,
      rest: [...(never ? ['没'] : []), ...(place ? ['在', place] : []), t.zh, '过', noun.zh],
      fr: join(
        who.fr,
        never ? `n’${AVOIR[who.index]} jamais` : `${AVOIR[who.index]} déjà`,
        t.verb.past,
        never ? none(noun) : some(noun),
        where,
      ),
    }
  }

  const trip = (who: Person): Clause => {
    const [place, where] = pickRow(places)
    const purpose = maybe(0.45, () => {
      const t = pick(transitives.filter((x) => known([x.zh])))
      const noun = pickNoun(t.takes)
      return { zh: [t.zh, noun.zh], fr: `${t.verb.inf} ${some(noun)}` }
    })
    const end = purpose?.zh ?? []
    const tense = pick(['now', 'future', 'past', 'not'])
    const go = (before: string[], ended: boolean, fr: string, time?: Moment): Clause => ({
      subject: who.zh,
      // 他去了商店, but 他去商店买衣服了
      rest: [...before, '去', ...(ended && !purpose ? ['了'] : []), place, ...end, ...(ended && purpose ? ['了'] : [])],
      fr: join(who.fr, fr, where, purpose?.fr),
      time,
    })
    if (tense === 'future') {
      return go(['想'], false, `${modals[0].present[who.index]} aller`, maybe(0.6, () => pickMoment(future)))
    }
    if (tense === 'now') {
      return go([], false, aller.present[who.index], maybe(0.6, () => pickMoment(habit)))
    }
    if (who.unknownGender) throw new Retry()
    const gone = participle(aller.past, who)
    const time = maybe(0.6, () => pickMoment(past))
    if (tense === 'past') return go([], true, `${ETRE[who.index]} ${gone}`, time)
    if (purpose) throw new Retry()
    return go(['没'], false, `${deny(ETRE[who.index])} ${gone}`, time)
  }

  const taste = (who: Person): Clause => {
    const negative = chance(0.3)
    const like = aimer.present[who.index]
    const before = negative ? ['不', '喜欢'] : chance(0.3) ? ['很', '喜欢'] : ['喜欢']
    const fr = negative ? deny(like) : before[0] === '很' ? `${like} beaucoup` : like
    if (chance(0.5)) {
      const noun = pickNoun(['food', 'drink', 'read', 'watch', 'study', 'listen', 'pet'])
      return { subject: who.zh, rest: [...before, noun.zh], fr: join(who.fr, fr, definite(noun)) }
    }
    const d = deed()
    const s = setting(who, d.still)
    return {
      subject: who.zh,
      rest: [...before, ...s.zh, ...d.zh],
      fr: join(who.fr, fr, d.verb.inf, d.some, s.fr),
    }
  }

  const possession = (who: Person): Clause => {
    const noun = pickNoun(['goods', 'read', 'pet', ...(who.pronoun ? ['person'] : [])])
    if (chance(0.3)) {
      return { subject: who.zh, rest: ['没有', noun.zh], fr: join(who.fr, deny(AVOIR[who.index]), none(noun)) }
    }
    const amount = counted(noun)
    return { subject: who.zh, rest: ['有', ...amount.zh], fr: join(who.fr, AVOIR[who.index], amount.fr) }
  }

  const feeling = (who: Person): Clause => {
    const adjective = pick(
      adjectives.filter((a) => a.takes.includes('someone') && known([a.zh]) && (!who.unknownGender || a.m === a.f)),
    )
    const [adv, fr, negative] = degree(adjective)
    const be = ETRE[who.index]
    return {
      subject: who.zh,
      rest: [...adv, adjective.zh, ...(adv[0] === '太' ? ['了'] : [])],
      fr: join(who.fr, negative ? deny(be) : be, `${fr}${agree(adjective, who.feminine, who.index > 2)}`),
      time: adjective.passing ? maybe(0.4, () => ({ zh: ['今天'], fr: 'aujourd’hui' })) : undefined,
    }
  }

  function degree(adjective: Adjective): [string[], string, boolean] {
    if (!adjective.noNegative && chance(0.2)) return [['不'], '', true]
    if (adjective.tooMuch && chance(0.2)) return [['太'], 'trop ', false]
    const [zh, fr] = pickRow(degrees)
    return [[zh], fr, false]
  }

  const comparison = (who: Person): Clause => {
    if (level < 2) throw new Retry()
    const adjective = pick(
      adjectives.filter((a) => a.compare && a.takes.includes('someone') && known([a.zh]) && (!who.unknownGender || a.m === a.f)),
    )
    const other = someone((p) => p !== who && (who.pronoun ? !p.pronoun : true) && p.index !== 5)
    return {
      subject: who.zh,
      rest: ['比', ...other.zh, adjective.zh],
      fr: join(who.fr, ETRE[who.index], 'plus', agree(adjective, who.feminine, who.index > 2), 'que', other.tonic),
    }
  }

  const job = (who: Person): Clause => {
    const [zh, m, f] = pick(
      jobs.filter(([word, a, b]) => known([word]) && !who.zh.includes(word) && (!who.unknownGender || a === b)),
    )
    if (who.index > 2 || jobs.some(([word]) => who.zh.includes(word))) throw new Retry()
    const negative = chance(0.3)
    const be = ETRE[who.index]
    return {
      subject: who.zh,
      rest: [...(negative ? ['不'] : []), '是', zh],
      fr: join(who.fr, negative ? deny(be) : be, who.feminine ? f : m),
    }
  }

  const manner = (who: Person): Clause => {
    if (level < 2) throw new Retry()
    const m = pick(manners.filter((x) => known([x.zh, x.how])))
    return {
      subject: who.zh,
      rest: [m.zh, '得', '很', m.how],
      fr: join(who.fr, m.verb.present[who.index], m.fr),
    }
  }

  const presence = (who: Person): Clause => {
    const [place, where] = pickRow([...places, ...indoors])
    const negative = chance(0.3)
    const be = ETRE[who.index]
    return {
      subject: who.zh,
      rest: [...(negative ? ['不'] : []), '在', place],
      fr: join(who.fr, negative ? deny(be) : be, where),
      time: maybe(0.5, () => ({ zh: ['现在'], fr: 'en ce moment' })),
    }
  }

  // --- Things --------------------------------------------------------------------
  const owners = [
    ['我', 'mon', 'ma', 'mes'],
    ['你', 'ton', 'ta', 'tes'],
    ['他', 'son', 'sa', 'ses'],
    ['她', 'son', 'sa', 'ses'],
  ]

  const thing = (): Clause => {
    const kind = pick(['description', 'description', 'comparison', 'where', 'there'])
    if (kind === 'there') {
      const pet = chance(0.4)
      const noun = pickNoun(pet ? ['pet'] : ['goods', 'read'], (n) => !['桌子', '椅子', '自行车', '票'].includes(n.zh))
      const [place, side, where] = pickRow(pet ? rooms : [...surfaces, ...rooms], 2)
      const amount = counted(noun)
      return { subject: [place, side], rest: ['有', ...amount.zh], fr: join('il y a', amount.fr, where) }
    }
    if (kind === 'where') {
      const noun = pickNoun(['goods', 'read'], (n) => !['桌子', '椅子', '自行车'].includes(n.zh) && !isPlural(n))
      const [zh, m, f] = pick(owners)
      const [place, side, where] = pickRow([...surfaces, ...rooms.slice(0, 2)], 2)
      const owner = noun.feminine && !startsWithVowel(noun.fr) ? f : m
      return { subject: [zh, '的', noun.zh], rest: ['在', place, side], fr: join(owner, noun.fr, 'est', where) }
    }
    const adjective = pick(adjectives.filter((a) => known([a.zh]) && (kind === 'description' || a.compare)))
    const tags = adjective.takes.filter((tag) => tag !== 'someone')
    const noun = pickNoun(tags, (n) => n.classifier !== undefined)
    if (!noun.classifier) throw new Retry()
    const plural = isPlural(noun)
    const be = plural ? 'sont' : 'est'
    const subject = ['这', noun.classifier, noun.zh]
    if (kind === 'comparison') {
      if (level < 2) throw new Retry()
      const other = plural ? (noun.feminine ? 'celles-là' : 'ceux-là') : noun.feminine ? 'celle-là' : 'celui-là'
      return {
        subject,
        rest: ['比', '那', noun.classifier, adjective.zh],
        fr: join(demonstrative(noun), be, 'plus', agree(adjective, noun.feminine, plural), 'que', other),
      }
    }
    const [adv, fr, negative] = degree(adjective)
    return {
      subject,
      rest: [...adv, adjective.zh, ...(adv[0] === '太' ? ['了'] : [])],
      fr: join(demonstrative(noun), negative ? deny(be) : be, `${fr}${agree(adjective, noun.feminine, plural)}`),
    }
  }

  // --- Sentences -----------------------------------------------------------------
  const personal: Record<string, (who: Person) => Clause> = {
    habitual: (who) => habitual(who),
    refusal, ongoing, wish, plan, skill, done, notDone, experience, trip, taste, possession, feeling, comparison,
    job, manner, presence,
  }
  const clause = (who: Person) => pick(Object.values(personal))(who)
  const zhOf = ({ time, subject, rest }: Clause, before: string[] = []) => [
    ...(time?.zh ?? []),
    ...subject,
    ...before,
    ...rest,
  ]
  /** The time opens a French sentence, and closes a subordinate clause. */
  const opening = (c: Clause) => (c.time ? `${c.time.fr}, ${c.fr}` : c.fr)
  const inside = (c: Clause) => join(c.fr, c.time?.fr)
  const need = (...words: string[]) => {
    if (!known(words)) throw new Retry()
  }
  const two = () => {
    const a = someone()
    return [a, someone((p) => p !== a)] as const
  }
  /** The same person in the next clause: « ma tante…, elle… ». */
  const again = (who: Person) =>
    who.pronoun ? who : people.find((p) => p.zh[0] === (who.index > 2 ? '他们' : who.feminine ? '她' : '他'))!
  /** 真 exclaims: it does not belong in a subordinate clause. After 如果, only 很 sounds right. */
  const subordinate = (c: Clause, conditional = false) => {
    if (c.rest.some((word) => word === '真' || (conditional && ['太', '非常', '特别', '比较'].includes(word)))) {
      throw new Retry()
    }
    return c
  }

  const statement = (c: Clause): Draft => ({ zh: [...zhOf(c), '。'], fr: `${opening(c)}.` })

  const yesOrNo = (): Draft => {
    const who = someone((p) => p.index !== 0 && p.index !== 3)
    const c = pick([habitual, wish, experience, skill, taste, presence, job])(who)
    if (c.rest.some((word) => ['不', '没', '很'].includes(word))) throw new Retry()
    return { zh: [...zhOf(c), '吗', '？'], fr: `est-ce que ${inside(c)} ?` }
  }

  const question = (): Draft => {
    const you = people[1]
    const kind = pick(['why', 'where', 'what'])
    if (kind === 'why') {
      need('为什么')
      const c = pick([refusal, habitual, taste, notDone])(you)
      if (c.rest.includes('很')) throw new Retry()
      return { zh: [...zhOf(c, ['为什么']), '？'], fr: `pourquoi est-ce que ${inside(c)} ?` }
    }
    if (kind === 'where') {
      const d = deed()
      if (d.still) throw new Retry()
      return {
        zh: ['你', '在', '哪儿', ...d.zh, '？'],
        fr: join('où est-ce que tu', d.verb.present[1], d.some, '?'),
      }
    }
    const t = pick(transitives.filter((x) => known([x.zh]) && !x.takes.includes('pet')))
    const s = setting(you)
    const time = maybe(0.5, () => pickMoment(future))
    return {
      zh: [...(time?.zh ?? []), '你', '想', ...s.zh, t.zh, '什么', '？'],
      fr: join('qu’est-ce que tu veux', t.verb.inf, s.fr, time?.fr, '?'),
    }
  }

  const opinion = (): Draft => {
    const [who, other] = two()
    const kind = pick(['think', 'say', 'know'])
    if (kind === 'think') {
      need('觉得')
      const c = chance(0.6) ? thing() : pick([feeling, comparison, manner])(other)
      if (c.rest[0] === '有' || c.rest[0] === '在') throw new Retry()
      const verb = 'trouve trouves trouve trouvons trouvez trouvent'.split(' ')[who.index]
      return { zh: [...who.zh, '觉得', ...zhOf(c), '。'], fr: `${who.fr} ${verb} que ${inside(c)}.` }
    }
    const c = chance(0.2) ? thing() : clause(other)
    if (kind === 'say') {
      const verb = 'dis dis dit disons dites disent'.split(' ')[who.index]
      return { zh: [...who.zh, '说', ...zhOf(c), '。'], fr: `${who.fr} ${verb} que ${inside(c)}.` }
    }
    need('知道')
    const verb = 'sais sais sait savons savez savent'.split(' ')[who.index]
    return { zh: [...who.zh, '知道', ...zhOf(c), '。'], fr: `${who.fr} ${verb} que ${inside(c)}.` }
  }

  const because = (): Draft => {
    need('因为', '所以')
    const [a, b] = two()
    const cause = subordinate(clause(a))
    const effect = subordinate(clause(chance(0.6) ? again(a) : b))
    return {
      zh: ['因为', ...zhOf(cause), '，', '所以', ...zhOf(effect), '。'],
      fr: `comme ${inside(cause)}, ${inside(effect)}.`,
    }
  }

  const although = (): Draft => {
    need('虽然', '但是')
    const [a, b] = two()
    const first = subordinate(clause(a))
    const second = subordinate(clause(chance(0.6) ? again(a) : b))
    return {
      zh: ['虽然', ...zhOf(first), '，', '但是', ...zhOf(second), '。'],
      fr: `${opening(first)}, mais ${inside(second)}.`,
    }
  }

  const condition = (): Draft => {
    need('如果', '就')
    const [a, b] = two()
    const first = subordinate(pick([refusal, taste, possession, feeling, presence])(a), true)
    const second = wish(chance(0.5) ? again(a) : b)
    return {
      zh: ['如果', ...zhOf(first), '，', ...zhOf(second, ['就']), '。'],
      fr: `si ${inside(first)}, ${inside(second)}.`,
    }
  }

  const when = (): Draft => {
    const [a, b] = two()
    const d = deed()
    const second = habitual(b)
    if (second.time || second.rest[0] === '也') throw new Retry()
    return {
      zh: [...a.zh, ...d.zh, '的', '时候', '，', ...zhOf(second), '。'],
      fr: `quand ${join(a.fr, d.verb.present[a.index], d.some)}, ${second.fr}.`,
    }
  }

  const contrast = (): Draft => {
    const [a, b] = two()
    const make = pick([habitual, wish, taste, possession, job, done, feeling])
    const first = make(a)
    const second = make(b)
    if (second.time) throw new Retry()
    return { zh: [...zhOf(first), '，', ...zhOf(second), '。'], fr: `${opening(first)}, et ${second.fr}.` }
  }

  const sequence = (): Draft => {
    need('先', '然后')
    const who = someone()
    const a = deed()
    const b = deed()
    if (a.zh[0] === b.zh[0]) throw new Retry()
    const time = maybe(0.5, () => pickMoment(habit))
    return {
      zh: [...(time?.zh ?? []), ...who.zh, '先', ...a.zh, '，', '然后', ...b.zh, '。'],
      fr: `${join(
        time && `${time.fr},`, who.fr, a.verb.present[who.index], 'd’abord', a.some,
      )}, puis ${join(b.verb.present[who.index], b.some)}.`,
    }
  }

  const structures = Object.entries({
    thing: () => statement(thing()),
    yesOrNo, question, opinion, because, although, condition, when, contrast, sequence,
    ...Object.fromEntries(
      Object.entries(personal).map(([kind, make]) => [kind, () => statement(make(someone()))]),
    ),
  })
  return (): Drawn | null => {
    try {
      const [kind, make] = pick(structures)
      const draft = make()
      return known(draft.zh.filter((word) => !(word in PUNCTUATION))) ? { ...draft, kind } : null
    } catch (error) {
      if (error instanceof Retry) return null
      throw error
    }
  }
}

const lengthOf = (words: string[]) => words.filter((word) => !(word in PUNCTUATION)).join('').length

function finish({ zh, fr }: Draft): Sentence {
  const simplified = zh.join('')
  const pinyin = zh.map((word) => PUNCTUATION[word] ?? ` ${lookup(word).pinyin}`).join('').trim()
  return {
    id: simplified,
    words: zh,
    simplified,
    pinyinTone: capitalize(pinyin),
    meaning: capitalize(elide(fr)).replace(/ \?$/, '\u00a0?'),
  }
}

/**
 * Different sentences of `length` Chinese characters, with words up to the HSK `level`.
 * When the level has too few of that length, the closest lengths complete the list.
 */
export function generateSentences(
  { length, level = 6, count = 20 }: { length: number; level?: number; count?: number },
  random: () => number = Math.random,
): Sentence[] {
  const draw = createGrammar(level, random)
  const exact = new Map<string, Draft>()
  const others = new Map<string, Draft>()
  const used: Record<string, number> = {}
  const TRIES = 6000
  for (let i = 0; i < TRIES && exact.size < count; i++) {
    const draft = draw()
    if (!draft) continue
    const key = draft.zh.join('')
    if (lengthOf(draft.zh) !== length) others.set(key, draft)
    // No structure takes over the session, unless nothing else fits
    else if (!exact.has(key) && ((used[draft.kind] ?? 0) < 3 || i > TRIES / 2)) {
      used[draft.kind] = (used[draft.kind] ?? 0) + 1
      exact.set(key, draft)
    }
  }
  const distance = (draft: Draft) => Math.abs(lengthOf(draft.zh) - length)
  const missing = count - exact.size
  const closest = missing > 0 ? [...others.values()].sort((a, b) => distance(a) - distance(b)).slice(0, missing) : []
  return [...exact.values(), ...closest].map(finish)
}
