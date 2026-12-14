import type { Work } from '../../types/content'

import qinghuaWangguantangJinianming from './qinghua-wangguantang-jinianming.json'
import lantingjiXu from './lantingji-xu.json'
import chuciYufu from './chuci-yufu.json'
import bieFu from './bie-fu.json'
import yuyuanjiushu from './yuyuanjiushu.json'
import gushiShijiuShouXibeiYouGaolou from './gushi-shijiu-shou-xibei-you-gaolou.json'
import changhenge from './changhenge.json'
import linjiangxianYeGuiLingao from './linjiangxian-ye-gui-lingao.json'

export const works: Work[] = [
  qinghuaWangguantangJinianming,
  lantingjiXu,
  chuciYufu,
  bieFu,
  yuyuanjiushu,
  gushiShijiuShouXibeiYouGaolou,
  changhenge,
  linjiangxianYeGuiLingao,
]

export const workMap: ReadonlyMap<string, Work> = new Map(
  works.map((work) => [work.id, work]),
)

export function getWorkById(id: string): Work | undefined {
  return workMap.get(id)
}

export default works
