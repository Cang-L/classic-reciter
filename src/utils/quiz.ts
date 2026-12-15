import type { Work } from '../types/content'
import type { QuizQuestion } from '../types/quiz'

const CLAUSE_RE = /[^\s\p{P}]+/gu
// 用来把句子拆成不含空白和标点的片段

export function normalizeAnswer(value: string): string {
  return value.replace(/[\s\p{P}]/gu, '')
}
// 删除标点与空白后比较

function buildQuestion(work: Work, segment: Work['segments'][number]): QuizQuestion | null {
  const clauses = Array.from(segment.text.matchAll(CLAUSE_RE))
  if (!clauses.length) return null // 找出分句，如果没有返回null

  const picked = clauses[Math.floor(Math.random() * clauses.length)]
  if (!picked) return null
  const start = picked.index ?? 0
  const end = start + picked[0].length // 选择分句挖空，index为起始位置，end为结束位置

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
    answer: picked[0],
  }
}

// 单篇课文所有句子各自生成一道题
export function createWorkQuestions(work: Work): QuizQuestion[] {
  return work.segments
    .map((segment) => buildQuestion(work, segment)) // 遍历所有segment,每个句子调用一次buildQuestion
    .filter((question): question is QuizQuestion => question !== null) // 过滤掉null
}

// 从所有课文中随机抽取count句，各自生成一道题
export function createOverallQuestions(works: Work[], count = 30): QuizQuestion[] {
  const pool = works.flatMap((work) => work.segments.map((segment) => ({ work, segment })))
  // 所有文章的句子构成题库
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
