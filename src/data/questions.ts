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

const WORD_LABELS = [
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

const PHRASE_LABELS = [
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
