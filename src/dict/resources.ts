/**
 * 资源名（市场 / 库存 / 终端里出现的那一大串）。
 *
 * 规则沿用官方命名习惯：元素符号保留（H、O、U、L、K、Z、X、G），
 * 化合物按「元素 + 氢化物 / 酸 / 氧化物 / 碱化物」组合，成锭的直接叫「锭」。
 */
const ELEMENT: MultipleMap = {
    Hydrogen: '氢',
    Oxygen: '氧',
    Utrium: '乌特里姆',
    Lemergium: '勒默基姆',
    Keanium: '基尼姆',
    Zynthium: '锌锡姆',
    Catalyst: '催化剂',
    Ghodium: '戈迪姆'
}

const SUFFIX: MultipleMap = {
    Hydride: '氢化物',
    Acid: '酸',
    Oxide: '氧化物',
    Alkalide: '碱化物'
}

const content: PageContent = {
    hashs: ['#!/'],
    content: [
        // ---------------------------------------------------------------- 一级矿物
        { 'en-US': 'Hydrogen', 'zh-CN': '氢' },
        { 'en-US': 'Oxygen', 'zh-CN': '氧' },
        { 'en-US': 'Utrium', 'zh-CN': '乌特里姆' },
        { 'en-US': 'Lemergium', 'zh-CN': '勒默基姆' },
        { 'en-US': 'Keanium', 'zh-CN': '基尼姆' },
        { 'en-US': 'Zynthium', 'zh-CN': '锌锡姆' },
        { 'en-US': 'Catalyst', 'zh-CN': '催化剂' },
        { 'en-US': 'Ghodium', 'zh-CN': '戈迪姆' },
        { 'en-US': 'Ops', 'zh-CN': 'ops' },

        // ---------------------------------------------------------------- 矿物锭
        {
            'en-US': /^(Utrium|Lemergium|Keanium|Zynthium) bar$/,
            'zh-CN': (text: string) => {
                const m = /^(\w+) bar$/.exec(text)
                return m ? `${ELEMENT[m[1]] ?? m[1]}锭` : text
            }
        },

        // ---------------------------------------------------------------- 化合物：氢化物 / 酸 / 氧化物 / 碱化物
        {
            'en-US': /^(Utrium|Lemergium|Keanium|Zynthium|Ghodium) (Hydride|Acid|Oxide|Alkalide)$/,
            'zh-CN': (text: string) => {
                const m = /^(\w+) (\w+)$/.exec(text)
                if (!m) return text
                return `${ELEMENT[m[1]] ?? m[1]}${SUFFIX[m[2]] ?? m[2]}`
            }
        },
        {
            'en-US': /^Catalyzed (Utrium|Lemergium|Keanium|Zynthium|Ghodium) (Acid|Alkalide)$/,
            'zh-CN': (text: string) => {
                const m = /^Catalyzed (\w+) (\w+)$/.exec(text)
                if (!m) return text
                return `催化${ELEMENT[m[1]] ?? m[1]}${SUFFIX[m[2]] ?? m[2]}`
            }
        },

        // ---------------------------------------------------------------- 特殊化合物
        { 'en-US': 'Hydroxide', 'zh-CN': '氢氧化物' },
        { 'en-US': 'Zynthium Keanite', 'zh-CN': '锌锡姆基尼特' },
        { 'en-US': 'Utrium Lemergite', 'zh-CN': '乌特里姆勒默基特' },
        { 'en-US': 'Ghodium melt', 'zh-CN': '戈迪姆熔液' },

        // ---------------------------------------------------------------- 工厂商品
        { 'en-US': 'Metal', 'zh-CN': '金属' },
        { 'en-US': 'Biomass', 'zh-CN': '生物质' },
        { 'en-US': 'Silicon', 'zh-CN': '硅' },
        { 'en-US': 'Mist', 'zh-CN': '雾' },
        { 'en-US': 'Purifier', 'zh-CN': '净化剂' },
        { 'en-US': 'Battery', 'zh-CN': '电池' },
        { 'en-US': 'Oxidant', 'zh-CN': '氧化剂' },
        { 'en-US': 'Reductant', 'zh-CN': '还原剂' },
        { 'en-US': 'Composite', 'zh-CN': '复合材料' },
        { 'en-US': 'Crystal', 'zh-CN': '晶体' },
        { 'en-US': 'Liquid', 'zh-CN': '液体' },
        { 'en-US': 'Alloy', 'zh-CN': '合金' },
        { 'en-US': 'Tube', 'zh-CN': '管材' },
        { 'en-US': 'Fixtures', 'zh-CN': '夹具' },
        { 'en-US': 'Frame', 'zh-CN': '框架' },
        { 'en-US': 'Hydraulics', 'zh-CN': '液压件' },
        { 'en-US': 'Machine', 'zh-CN': '机械' },
        { 'en-US': 'Cell', 'zh-CN': '细胞' },
        { 'en-US': 'Phlegm', 'zh-CN': '粘液' },
        { 'en-US': 'Tissue', 'zh-CN': '组织' },
        { 'en-US': 'Muscle', 'zh-CN': '肌肉' },
        { 'en-US': 'Organoid', 'zh-CN': '类器官' },
        { 'en-US': 'Organism', 'zh-CN': '生物体' },
        { 'en-US': 'Wire', 'zh-CN': '导线' },
        { 'en-US': 'Switch', 'zh-CN': '开关' },
        { 'en-US': 'Transistor', 'zh-CN': '晶体管' },
        { 'en-US': 'Microchip', 'zh-CN': '微型芯片' },
        { 'en-US': 'Circuit', 'zh-CN': '电路' },
        { 'en-US': 'Device', 'zh-CN': '装置' },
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
