export interface Work {
  id: string
  title: string
  author: string
  dynasty: string
  segments: Segment[]       // 按句子划分，可以用来出题或背诵
  annotations: Annotation[] // 注释表
  trickyChars: TrickChar[]  // 易错字表
}

interface Segment {
    id: string
    order: number
    text: string            // 原文本
}

interface Annotation {
    id: string
    term: string            // 被注释的词/字
    note: string            // 释义
    occurrences?: { segmentId: string; index: number; length: number }[]
    // 出处
}

interface TrickChar {
    char: string            // 正确字
    confusions : string[]   // 形/音近字，干扰项
    hint?: string           // 提示
}