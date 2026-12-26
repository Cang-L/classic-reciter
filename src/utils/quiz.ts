import type { Work } from '../types/content'
import type { QuizQuestion } from '../types/quiz'

const CLAUSE_RE = /[^\s\p{P}]+(?:、[^\s\p{P}]+)*/gu
// 用来把句子拆成不含空白和标点的片段
const BOOK_TITLE_RE = /《[^》]*》|〈[^〉]*〉/gu
// 双书名号和单书名号

type TextRange = {
  start: number
  end: number
}

export function normalizeAnswer(value: string): string {
  return value.replace(/[\s\p{P}]/gu, '')
}
// 删除标点与空白后比较

function getTextRanges(text: string, pattern: RegExp): TextRange[] {
  return Array.from(text.matchAll(pattern), (match) => {
    const start = match.index ?? 0
    return { start, end: start + match[0].length }
  })
}

function getBlankableClauses(text: string): TextRange[] {
  const titleRanges = getTextRanges(text, BOOK_TITLE_RE)
  const clauseRanges = getTextRanges(text, CLAUSE_RE)

  const isInsideTitle = (range: TextRange) =>
    titleRanges.some((title) => range.start >= title.start && range.end <= title.end)

  // 书名号内部的小句不单独作为候选
  const normalClauses = clauseRanges.filter((range) => !isInsideTitle(range))

  const mergedTitleRanges: TextRange[] = []
  const usedClauses = new Set<TextRange>()

  for (const title of titleRanges) {
    const following = normalClauses.find((clause) => clause.start >= title.end)

    // 只合并紧邻书名号之后的小句（中间可包含空白）
    if (following && text.slice(title.end, following.start).trim() === '') {
      mergedTitleRanges.push({
        start: title.start,
        end: following.end,
      })
      usedClauses.add(following)
    }
  }

  return [...normalClauses.filter((clause) => !usedClauses.has(clause)), ...mergedTitleRanges].sort(
    (a, b) => a.start - b.start,
  )
}

function buildQuestion(work: Work, segment: Work['segments'][number]): QuizQuestion | null {
  const clauses = getBlankableClauses(segment.text)
  if (!clauses.length) return null

  const picked = clauses[Math.floor(Math.random() * clauses.length)]
  if (!picked) return null

  const { start, end } = picked

  return {
    id: `${work.id}:${segment.id}`,
    workId: work.id,
    workTitle: work.title,
    workAuthor: work.author,
    workDynasty: work.dynasty,
    segmentId: segment.id,
    sentence: segment.text,
    before: segment.text.slice(0, start),
    after: segment.text.slice(end),
    answer: segment.text.slice(start, end),
  }
}

// 单篇课文所有句子各自生成一道题
export function createWorkQuestions(work: Work): QuizQuestion[] {
  return work.segments
    .map((segment) => buildQuestion(work, segment))
    .filter((question): question is QuizQuestion => question !== null)
}

// 从所有课文中随机抽取count句，各自生成一道题
export function createOverallQuestions(works: Work[], count = 30): QuizQuestion[] {
  const pool = works.flatMap((work) =>
    work.segments
      // 没有可挖空小句的句子不进入抽题池
      .filter((segment) => getBlankableClauses(segment.text).length > 0)
      .map((segment) => ({ work, segment })),
  )

  // Fisher-Yates 洗牌
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = pool[i]!
    pool[i] = pool[j]!
    pool[j] = temp
  }

  return pool
    .slice(0, count)
    .map(({ work, segment }) => buildQuestion(work, segment))
    .filter((question): question is QuizQuestion => question !== null)
}
