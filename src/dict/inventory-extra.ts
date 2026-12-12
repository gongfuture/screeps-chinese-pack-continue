/**
 * 库存页（装饰 / 像素化 / Steam 相关）。
 *
 * 这一页是 app2（Angular 8）那层写的，文案不在 AngularJS 模板里，
 * 是从实际渲染出来的 DOM 里一个个抠出来的。
 */
const content: PageContent = {
    hashs: ['#!/'],
    content: [
        { 'en-US': 'This section contains ephemeral resources that are stored directly in your account.', 'zh-CN': '这里显示的是直接存在你账号里的临时资源。' },
        { 'en-US': 'Pixelization progress', 'zh-CN': '像素化进度' },
        { 'en-US': 'How to get pixels?', 'zh-CN': '怎么获得像素？' },
        { 'en-US': 'You need', 'zh-CN': '你需要' },
        { 'en-US': 'to pixelize one decoration.', 'zh-CN': '才能像素化一个装饰。' },
        { 'en-US': 'Restrict by theme', 'zh-CN': '按主题筛选' },
        { 'en-US': 'All', 'zh-CN': '全部' },
        { 'en-US': 'Select all', 'zh-CN': '全选' },
        { 'en-US': 'Convert to pixels', 'zh-CN': '转换为像素' },
        { 'en-US': 'Steam inventory', 'zh-CN': 'Steam 库存' },
        { 'en-US': 'Steam Community Market', 'zh-CN': 'Steam 社区市场' },
        { 'en-US': 'Drag to Transfer to Steam', 'zh-CN': '拖拽以转移到 Steam' },
        { 'en-US': 'Dragged decorations will be deactivated.', 'zh-CN': '拖拽过去的装饰会被停用。' },
        { 'en-US': 'Drag to take from Steam', 'zh-CN': '拖拽以从 Steam 获取' },
        { 'en-US': 'You have no decorations yet', 'zh-CN': '你还没有装饰' },
        { 'en-US': 'and pixelize your first decoration!', 'zh-CN': '并像素化你的第一个装饰！' },
        { 'en-US': 'Get', 'zh-CN': '获取' },
        {
            'en-US': /^Get (\d+) items? for$/,
            'zh-CN': (text: string) => {
                const m = /^Get (\d+) items? for$/.exec(text)
                return m ? `获取 ${m[1]} 个，花费` : text
            }
        },
        {
            'en-US': /^Unselect \((\d+)\)$/,
            'zh-CN': (text: string) => text.replace(/^Unselect \((\d+)\)$/, '取消选择（$1）')
        }
    ]
}

export default content
