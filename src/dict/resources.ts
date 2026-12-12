/**
 * 资源名（市场 / 库存 / 终端里出现的那一大串）。
 *
 * 译名照抄社区维护的中文文档，不自己瞎音译：
 * https://screeps-cn.github.io/resources.html （「矿物中译名」那张表）
 *
 *   HYDROGEN 氢 / OXYGEN 氧 / UTRIUM 奥纯 / KEANIUM 克安 /
 *   LEMERGIUM 灵摩 / ZYNTHIUM 仁笛 / CATALYST 萃托 / GHODIUM 寇丁 /
 *   HYDROXIDE 氢氧 / ZYNTHIUM KEANITE 仁克 / UTRIUM LEMERGITE 奥灵 /
 *   一级化合物「氢化X / 氧化X」、二级「X酸 / X碱」、三级「萃X酸 / 萃X碱」
 */
const ELEMENT: MultipleMap = {
    Hydrogen: '氢',
    Oxygen: '氧',
    Utrium: '奥纯',
    Lemergium: '灵摩',
    Keanium: '克安',
    Zynthium: '仁笛',
    Catalyst: '萃托',
    Ghodium: '寇丁'
}

/** 一级化合物：氢化X / 氧化X */
const TIER1: MultipleMap = {
    Hydride: '氢化',
    Oxide: '氧化'
}

/** 二级化合物：X酸 / X碱 */
const TIER2: MultipleMap = {
    Acid: '酸',
    Alkalide: '碱'
}

const content: PageContent = {
    hashs: ['#!/'],
    content: [
        // ---------------------------------------------------------------- 基本元素
        { 'en-US': 'Hydrogen', 'zh-CN': '氢' },
        { 'en-US': 'Oxygen', 'zh-CN': '氧' },
        { 'en-US': 'Utrium', 'zh-CN': '奥纯' },
        { 'en-US': 'Lemergium', 'zh-CN': '灵摩' },
        { 'en-US': 'Keanium', 'zh-CN': '克安' },
        { 'en-US': 'Zynthium', 'zh-CN': '仁笛' },
        { 'en-US': 'Catalyst', 'zh-CN': '萃托' },
        { 'en-US': 'Ghodium', 'zh-CN': '寇丁' },
        { 'en-US': 'Ops', 'zh-CN': 'ops' },

        // ---------------------------------------------------------------- 矿物锭
        {
            'en-US': /^(Utrium|Lemergium|Keanium|Zynthium) bar$/,
            'zh-CN': (text: string) => {
                const m = /^(\w+) bar$/.exec(text)
                return m ? `${ELEMENT[m[1]] ?? m[1]}锭` : text
            }
        },

        // ---------------------------------------------------------------- 一级化合物（氢化 / 氧化）
        {
            'en-US': /^(Utrium|Lemergium|Keanium|Zynthium|Ghodium) (Hydride|Oxide)$/,
            'zh-CN': (text: string) => {
                const m = /^(\w+) (\w+)$/.exec(text)
                if (!m) return text
                return `${TIER1[m[2]] ?? ''}${ELEMENT[m[1]] ?? m[1]}`
            }
        },

        // ---------------------------------------------------------------- 二级化合物（酸 / 碱）
        {
            'en-US': /^(Utrium|Lemergium|Keanium|Zynthium|Ghodium) (Acid|Alkalide)$/,
            'zh-CN': (text: string) => {
                const m = /^(\w+) (\w+)$/.exec(text)
                if (!m) return text
                return `${ELEMENT[m[1]] ?? m[1]}${TIER2[m[2]] ?? m[2]}`
            }
        },

        // ---------------------------------------------------------------- 三级化合物（萃X酸 / 萃X碱）
        {
            'en-US': /^Catalyzed (Utrium|Lemergium|Keanium|Zynthium|Ghodium) (Acid|Alkalide)$/,
            'zh-CN': (text: string) => {
                const m = /^Catalyzed (\w+) (\w+)$/.exec(text)
                if (!m) return text
                return `萃${ELEMENT[m[1]] ?? m[1]}${TIER2[m[2]] ?? m[2]}`
            }
        },

        // ---------------------------------------------------------------- 特殊化合物
        { 'en-US': 'Hydroxide', 'zh-CN': '氢氧' },
        { 'en-US': 'Zynthium Keanite', 'zh-CN': '仁克' },
        { 'en-US': 'Utrium Lemergite', 'zh-CN': '奥灵' },
        { 'en-US': 'Ghodium melt', 'zh-CN': '寇丁熔液' },

        // ---------------------------------------------------------------- 原始商品（文档里有中文名）
        { 'en-US': 'Metal', 'zh-CN': '金属' },
        { 'en-US': 'Biomass', 'zh-CN': '生物质' },
        { 'en-US': 'Silicon', 'zh-CN': '硅' },
        { 'en-US': 'Mist', 'zh-CN': '迷雾' },
        { 'en-US': 'Purifier', 'zh-CN': '净化剂' },
        { 'en-US': 'Battery', 'zh-CN': '电池' },
        { 'en-US': 'Oxidant', 'zh-CN': '氧化剂' },
        { 'en-US': 'Reductant', 'zh-CN': '还原剂' },

        // ---------------------------------------------------------------- 加工商品（四条产业链）
        { 'en-US': 'Composite', 'zh-CN': '复合材料' },
        { 'en-US': 'Crystal', 'zh-CN': '晶体' },
        { 'en-US': 'Liquid', 'zh-CN': '液体' },
        // 机械
        { 'en-US': 'Alloy', 'zh-CN': '合金' },
        { 'en-US': 'Tube', 'zh-CN': '管材' },
        { 'en-US': 'Fixtures', 'zh-CN': '夹具' },
        { 'en-US': 'Frame', 'zh-CN': '框架' },
        { 'en-US': 'Hydraulics', 'zh-CN': '液压件' },
        { 'en-US': 'Machine', 'zh-CN': '机械' },
        // 电子
        { 'en-US': 'Wire', 'zh-CN': '导线' },
        { 'en-US': 'Switch', 'zh-CN': '开关' },
        { 'en-US': 'Transistor', 'zh-CN': '晶体管' },
        { 'en-US': 'Microchip', 'zh-CN': '微型芯片' },
        { 'en-US': 'Circuit', 'zh-CN': '电路' },
        { 'en-US': 'Device', 'zh-CN': '装置' },
        // 生物
        { 'en-US': 'Cell', 'zh-CN': '细胞' },
        { 'en-US': 'Phlegm', 'zh-CN': '粘液' },
        { 'en-US': 'Tissue', 'zh-CN': '组织' },
        { 'en-US': 'Muscle', 'zh-CN': '肌肉' },
        { 'en-US': 'Organoid', 'zh-CN': '类器官' },
        { 'en-US': 'Organism', 'zh-CN': '生物体' },
        // 奥秘
        { 'en-US': 'Condensate', 'zh-CN': '冷凝液' },
        { 'en-US': 'Concentrate', 'zh-CN': '浓缩液' },
        { 'en-US': 'Extract', 'zh-CN': '提取液' },
        { 'en-US': 'Spirit', 'zh-CN': '精魂' },
        { 'en-US': 'Emanation', 'zh-CN': '散发物' },
        { 'en-US': 'Essence', 'zh-CN': '精华' },

        // ---------------------------------------------------------------- 数值单位 / 表头
        { 'en-US': 'Cr', 'zh-CN': '点数' },
        {
            'en-US': /^shard(\d+)$/,
            'zh-CN': (text: string) => text.replace(/^shard(\d+)$/, '位面 $1')
        }
    ]
}

export default content
