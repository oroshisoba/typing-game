import { toRomaji } from 'wanakana'

import { validateQuestionSet } from '../features/typing/engine'
import type {
  LevelId,
  PhraseDifficulty,
  Question,
} from '../features/typing/types'

const ROMAJI_VARIANTS = [
  ['shi', 'si'],
  ['chi', 'ti'],
  ['tsu', 'tu'],
] as const

function replaceOneOccurrenceAt(text: string, from: string, to: string): string[] {
  const results: string[] = []
  let startIndex = text.indexOf(from)
  while (startIndex >= 0) {
    results.push(
      `${text.slice(0, startIndex)}${to}${text.slice(startIndex + from.length)}`,
    )
    startIndex = text.indexOf(from, startIndex + 1)
  }
  return results
}

function buildRomajiVariants(base: string): readonly string[] {
  const seen = new Set<string>([base])
  const queue = [base]

  while (queue.length > 0) {
    const current = queue.shift()
    if (!current) {
      continue
    }

    for (const [left, right] of ROMAJI_VARIANTS) {
      for (const [from, to] of [
        [left, right],
        [right, left],
      ] as const) {
        for (const replaced of replaceOneOccurrenceAt(current, from, to)) {
          if (seen.has(replaced)) {
            continue
          }
          seen.add(replaced)
          queue.push(replaced)
        }
      }
    }
  }

  return [...seen]
}

function toAcceptedRomaji(text: string): readonly string[] {
  const normalized = toRomaji(text, { upcaseKatakana: false }).replace(/[^a-z]/g, '')
  return buildRomajiVariants(normalized)
}

function buildKanaQuestions(
  levelId: Extract<LevelId, 'words'>,
  prefix: string,
  labels: readonly string[],
): readonly Question[] {
  return labels.map((label, index) => ({
    id: `${prefix}-${(index + 1).toString().padStart(2, '0')}`,
    levelId,
    label,
    accepted: toAcceptedRomaji(label),
  }))
}

function getPhraseDifficulty(label: string): PhraseDifficulty {
  const length = label.replace(/[ 　]/g, '').length
  if (length <= 7) {
    return 'short'
  }
  if (length <= 12) {
    return 'medium'
  }
  return 'long'
}

function buildPhraseQuestions(labels: readonly string[]): readonly Question[] {
  return labels.map((label, index) => ({
    id: `phrases-${(index + 1).toString().padStart(2, '0')}`,
    levelId: 'phrases',
    label,
    accepted: toAcceptedRomaji(label),
    difficulty: getPhraseDifficulty(label),
  }))
}

function uniqueLabels(labels: readonly string[]): readonly string[] {
  return [...new Set(labels)]
}

const CORE_WORD_LABELS = [
  'ねこ',
  'いぬ',
  'くま',
  'すし',
  'りんご',
  'さかな',
  'でんしゃ',
  'じてんしゃ',
  'たまご',
  'おにぎり',
  'みかん',
  'ぶどう',
  'はさみ',
  'えんぴつ',
  'じしょ',
  'つくえ',
  'いす',
  'とけい',
  'かばん',
  'ぼうし',
  'はな',
  'やま',
  'かわ',
  'そら',
  'ひこうき',
  'おんがく',
  'かいが',
  'うんどう',
  'がっこう',
  'せんせい',
  'えほん',
  'ノート',
  'こくご',
  'さんすう',
  'りか',
  'しゃかい',
  'こうえん',
  'すべりだい',
  'ぶらんこ',
  'てつぼう',
  'しんごう',
  'かさ',
  'ながぐつ',
  'てぶくろ',
  'せんぷうき',
  'れいぞうこ',
  'でんき',
  'まど',
  'どあ',
  'せっけん',
  'はぶらし',
  'おふろ',
  'ほし',
  'つき',
  'たいよう',
  'くつした',
  'ハンカチ',
  'でんわ',
] as const

const GENERATED_WORD_THEME_LABELS = {
  school: [
    'きょうしつ',
    'ろうか',
    'たいいくかん',
    'としょしつ',
    'きゅうしょく',
    'こくばん',
    'しゅっせきぼ',
    'れんらくちょう',
    'けしごむ',
    'ものさし',
    'がようし',
    'えのぐ',
    'すいとう',
    'うわばき',
    'ぼうえんきょう',
    'じっけん',
    'ほけんしつ',
    'きょうかしょ',
    'きゅうしょくとうばん',
    'そうじ',
  ],
  life: [
    'まくら',
    'ふとん',
    'でんきゅう',
    'せんたく',
    'せんたくもの',
    'たおる',
    'かがみ',
    'くし',
    'すぷーん',
    'ふぉーく',
    'こっぷ',
    'しょっき',
    'なべ',
    'やかん',
    'おさら',
    'ちゃわん',
    'れんじ',
    'とーすたー',
    'かいだん',
    'げんかん',
  ],
  nature: [
    'さくら',
    'たんぽぽ',
    'ちゅーりっぷ',
    'ひまわり',
    'すずめ',
    'からす',
    'ちょうちょ',
    'かぶとむし',
    'せみ',
    'てんとうむし',
    'にじ',
    'くも',
    'あめ',
    'ゆき',
    'かぜ',
    'もり',
    'うみ',
    'みずうみ',
    'いけ',
    'たき',
  ],
  play: [
    'おにごっこ',
    'かくれんぼ',
    'なわとび',
    'どっじぼーる',
    'さっかー',
    'ばすけっと',
    'きゃっちぼーる',
    'たっち',
    'かるた',
    'すごろく',
    'ぱずる',
    'おりがみ',
    'しゃぼんだま',
    'つみき',
    'らじこん',
    'みずあそび',
    'すなあそび',
    'あやとり',
    'こま',
    'けんだま',
  ],
} as const

const WORD_LABELS = uniqueLabels([
  ...CORE_WORD_LABELS,
  ...Object.values(GENERATED_WORD_THEME_LABELS).flat(),
])

const CORE_PHRASE_LABELS = [
  'おはよう',
  'こんにちは',
  'こんばんは',
  'ありがとう',
  'またあした',
  'たのしいね',
  'いってきます',
  'ただいま',
  'おやすみ',
  'だいじょうぶ',
  'きょうもがんばろう',
  'ゆっくりうってね',
  'たのしくれんしゅう',
  'みぎてでおしてね',
  'ひだりてもつかおう',
  'ねこがそばにいるよ',
  'いぬとさんぽしよう',
  'きょうはてんきがいい',
  'ぼうしをわすれないで',
  'みずをのんでひとやすみ',
  'まちがえてもだいじょうぶだから',
  'はじめはゆっくりすすもう',
  'きょうのれんしゅうをさいごまで',
  'えいじをみながらおしてみよう',
  'つぎのもんだいにもチャレンジしよう',
  'ていねいにうつとせいかくになるよ',
  'できたらおおきなこえでよろこぼう',
  'なんどもしゅうちゅうしてうってみよう',
  'すこしずつはやさをあげていこう',
  'さいごまでおちついてうてたらばっちり',
  'きょうのれんしゅうのせいかをかぞえてみよう',
] as const

const SHORT_PHRASE_HEADS = [
  'きょう',
  'いま',
  'つぎ',
  'まず',
  'あとで',
  'みぎて',
  'ひだりて',
  'えがお',
  'しずかに',
  'ゆっくり',
] as const

const SHORT_PHRASE_TAILS = [
  'いこう',
  'やろう',
  'おそう',
  'みよう',
  'すすもう',
  'だいじょうぶ',
  'れんしゅう',
  'おちつこう',
  'ひとやすみ',
] as const

const MEDIUM_SUBJECTS = [
  'きょうのぼく',
  'きょうのわたし',
  'みんなで',
  'せんせいと',
  'ともだちと',
  'いっしょに',
] as const

const MEDIUM_ACTIONS = [
  'たのしくれんしゅうしよう',
  'ていねいにうってみよう',
  'こえにだしてよんでみよう',
  'つぎのもんだいにすすもう',
  'しんこきゅうしてはじめよう',
  'いっぽずつすすめよう',
] as const

const LONG_SUBJECTS = [
  'きょうのれんしゅうでは',
  'つぎのもんだいでは',
  'まちがえてしまっても',
  'ていねいにうてたときは',
  'おわりまでがんばれたら',
] as const

const LONG_PLACES = [
  'きょうしつで',
  'おうちで',
  'としょしつで',
  'こうえんで',
  'たいいくかんで',
] as const

const LONG_ACTIONS = [
  'おちついてもじをみてうとう',
  'ひとつずつかくにんしてすすめよう',
  'つぎのきーをみつけておしていこう',
  'あわてずにせいかくにうっていこう',
  'できたところをほめながらすすもう',
] as const

function buildShortPhrases(): readonly string[] {
  const generated: string[] = []
  for (const head of SHORT_PHRASE_HEADS) {
    for (const tail of SHORT_PHRASE_TAILS) {
      generated.push(`${head}${tail}`)
    }
  }
  return generated
}

function buildMediumPhrases(): readonly string[] {
  const generated: string[] = []
  for (const subject of MEDIUM_SUBJECTS) {
    for (const action of MEDIUM_ACTIONS) {
      generated.push(`${subject}${action}`)
    }
  }
  return generated
}

function buildLongPhrases(): readonly string[] {
  const generated: string[] = []
  for (const subject of LONG_SUBJECTS) {
    for (const place of LONG_PLACES) {
      for (const action of LONG_ACTIONS) {
        generated.push(`${subject}${place}${action}`)
      }
    }
  }
  return generated
}

const GENERATED_PHRASE_LABELS = [
  ...buildShortPhrases(),
  ...buildMediumPhrases(),
  ...buildLongPhrases(),
] as const

const PHRASE_LABELS = uniqueLabels([
  ...CORE_PHRASE_LABELS,
  ...GENERATED_PHRASE_LABELS,
])

export const QUESTIONS: readonly Question[] = [
  { id: 'keys-f', levelId: 'keys', label: 'F', accepted: ['f'] },
  { id: 'keys-j', levelId: 'keys', label: 'J', accepted: ['j'] },
  { id: 'keys-a', levelId: 'keys', label: 'A', accepted: ['a'] },
  { id: 'keys-s', levelId: 'keys', label: 'S', accepted: ['s'] },
  { id: 'keys-l', levelId: 'keys', label: 'L', accepted: ['l'] },

  { id: 'vowels-a', levelId: 'vowels', label: 'あ', accepted: ['a'] },
  { id: 'vowels-i', levelId: 'vowels', label: 'い', accepted: ['i'] },
  { id: 'vowels-u', levelId: 'vowels', label: 'う', accepted: ['u'] },
  { id: 'vowels-e', levelId: 'vowels', label: 'え', accepted: ['e'] },
  { id: 'vowels-o', levelId: 'vowels', label: 'お', accepted: ['o'] },

  ...buildKanaQuestions('words', 'words', WORD_LABELS),
  ...buildPhraseQuestions(PHRASE_LABELS),
]

validateQuestionSet(QUESTIONS)

export function getQuestionsByLevel(
  levelId: LevelId,
  count = 5,
  options?: { phraseDifficulty?: PhraseDifficulty },
): readonly Question[] {
  const filtered = QUESTIONS.filter((question) => {
    if (question.levelId !== levelId) {
      return false
    }
    if (
      levelId === 'phrases' &&
      options?.phraseDifficulty &&
      question.difficulty !== options.phraseDifficulty
    ) {
      return false
    }
    return true
  })
  return filtered.slice(0, count)
}
