/**
 * 全局词典：在任何页面都会生效的通用文案。
 *
 * 首页、按钮、对话框、状态词这类东西放这里；
 * 只在某个页面出现的文案请放到对应页面的词典里，避免串味。
 */
const content: PageContent = {
    hashs: ['#!/'],
    content: [
        // ---------------------------------------------------------------- 通用按钮 / 动作
        { 'en-US': 'Close', 'zh-CN': '关闭' },
        { 'en-US': 'Submit', 'zh-CN': '提交' },
        { 'en-US': 'Select', 'zh-CN': '选择' },
        { 'en-US': 'Buy', 'zh-CN': '购买' },
        { 'en-US': 'Read more', 'zh-CN': '了解更多' },
        { 'en-US': 'Learn more', 'zh-CN': '了解更多' },
        { 'en-US': 'Translate', 'zh-CN': '翻译' },
        { 'en-US': 'Connect', 'zh-CN': '连接' },
        { 'en-US': 'Rotate', 'zh-CN': '旋转' },
        { 'en-US': 'Increment', 'zh-CN': '递增' },
        { 'en-US': 'Refund', 'zh-CN': '退款' },
        { 'en-US': 'Cancel deletion', 'zh-CN': '取消删除' },
        { 'en-US': 'Do you really want to delete this creep?', 'zh-CN': '确实要删除这个 creep 吗？' },
        { 'en-US': 'Do you really want to rename this creep?', 'zh-CN': '确实要重命名这个 creep 吗？' },
        { 'en-US': 'Do you really want to reset all changes?', 'zh-CN': '确实要重置所有改动吗？' },
        { 'en-US': 'Do you want to proceed?', 'zh-CN': '确定要继续吗？' },
        { 'en-US': 'Do you really want to', 'zh-CN': '确实要' },

        // ---------------------------------------------------------------- 通用状态
        { 'en-US': 'Yes', 'zh-CN': '是' },
        { 'en-US': 'No', 'zh-CN': '否' },
        { 'en-US': 'None', 'zh-CN': '无' },
        { 'en-US': 'Active', 'zh-CN': '已激活' },
        { 'en-US': 'Activated', 'zh-CN': '已激活' },
        { 'en-US': 'Not available', 'zh-CN': '不可用' },
        { 'en-US': 'expired', 'zh-CN': '已过期' },
        { 'en-US': 'current', 'zh-CN': '当前' },
        { 'en-US': 'default', 'zh-CN': '默认' },
        { 'en-US': 'available now: Operator', 'zh-CN': '现已可用：Operator' },
        { 'en-US': 'coming soon!', 'zh-CN': '即将推出！' },
        { 'en-US': 'In Development', 'zh-CN': '开发中' },
        { 'en-US': 'Temporarily disabled', 'zh-CN': '暂时停用' },
        { 'en-US': 'Urgent', 'zh-CN': '紧急' },
        { 'en-US': 'Unknown error', 'zh-CN': '未知错误' },
        { 'en-US': 'No data', 'zh-CN': '暂无数据' },
        { 'en-US': 'Some content', 'zh-CN': '部分内容' },
        { 'en-US': 'Required Field', 'zh-CN': '必填项' },
        { 'en-US': 'Name has reached maximum limit of 50 characters allowed', 'zh-CN': '名称已达上限 50 个字符' },

        // ---------------------------------------------------------------- 通用字段
        { 'en-US': 'Name', 'zh-CN': '名称' },
        { 'en-US': 'Email', 'zh-CN': '邮箱' },
        { 'en-US': 'User', 'zh-CN': '用户' },
        { 'en-US': 'Score', 'zh-CN': '得分' },
        { 'en-US': 'Color', 'zh-CN': '颜色' },
        { 'en-US': 'Location', 'zh-CN': '位置' },
        { 'en-US': 'After:', 'zh-CN': '之后：' },
        { 'en-US': 'Total', 'zh-CN': '总计' },

        // ---------------------------------------------------------------- 品质 / 等级
        { 'en-US': 'Standard', 'zh-CN': '标准' },
        { 'en-US': 'Premium Quality', 'zh-CN': '精良品质' },
        { 'en-US': 'Deluxe', 'zh-CN': '豪华' },
        { 'en-US': 'Level 1', 'zh-CN': '等级 1' },
        { 'en-US': 'Level 2', 'zh-CN': '等级 2' },
        { 'en-US': 'Level 3', 'zh-CN': '等级 3' },
        { 'en-US': 'Level 4', 'zh-CN': '等级 4' },
        { 'en-US': 'Level 5', 'zh-CN': '等级 5' },
        { 'en-US': 'Tier 1', 'zh-CN': '一阶' },
        { 'en-US': 'Tier 2', 'zh-CN': '二阶' },
        { 'en-US': 'Tier 3', 'zh-CN': '三阶' },

        // ---------------------------------------------------------------- 统计口径（punchcard 的 label）
        { 'en-US': 'points', 'zh-CN': '点数' },
        { 'en-US': 'Control', 'zh-CN': '控制' },
        { 'en-US': 'CPU:', 'zh-CN': 'CPU：' },
        { 'en-US': 'Mem:', 'zh-CN': '内存：' },
        { 'en-US': 'Newer', 'zh-CN': '较新' },
        { 'en-US': 'Older', 'zh-CN': '较旧' },
        { 'en-US': 'Your CPU is disabled!', 'zh-CN': '你的 CPU 已停用！' },
        { 'en-US': 'Unlock your CPU here', 'zh-CN': '点此解锁 CPU' },
        { 'en-US': 'Your CPU is limited', 'zh-CN': '你的 CPU 受限' },
        { 'en-US': 'control points', 'zh-CN': '控制点数' },
        { 'en-US': 'energy points', 'zh-CN': '能量点数' },
        { 'en-US': 'creep body parts', 'zh-CN': 'creep 部件数' },
        { 'en-US': 'tick', 'zh-CN': '每 tick' },
        { 'en-US': 'Energy', 'zh-CN': '能量' },
        { 'en-US': 'harvested', 'zh-CN': '采集' },
        { 'en-US': 'on construct', 'zh-CN': '· 建造' },
        { 'en-US': 'on creeps', 'zh-CN': '· creep' },
        { 'en-US': 'Creeps', 'zh-CN': 'Creep' },
        { 'en-US': 'produced', 'zh-CN': '生产' },
        { 'en-US': 'lost', 'zh-CN': '损失' },
        { 'en-US': 'Power', 'zh-CN': 'Power' },
        { 'en-US': 'processed', 'zh-CN': '加工' },
        { 'en-US': '1 hour', 'zh-CN': '1 小时' },
        { 'en-US': '24 hours', 'zh-CN': '24 小时' },
        { 'en-US': '7 days', 'zh-CN': '7 天' },

        // ---------------------------------------------------------------- 版本更新提示
        { 'en-US': 'New update is available, please restart.', 'zh-CN': '有新版本可用，请重新加载页面。' },
        { 'en-US': 'New update is available', 'zh-CN': '有新版本可用' },
        { 'en-US': 'RELOAD', 'zh-CN': '重新加载' },

        // ---------------------------------------------------------------- 通用错误
        { 'en-US': 'An error occured while performing the request', 'zh-CN': '请求时出错' },
        { 'en-US': 'An error occured while verifying your email.', 'zh-CN': '验证邮箱时出错。' },
        { 'en-US': 'Unknown error occured.', 'zh-CN': '发生未知错误。' },
        { 'en-US': 'there is nothing', 'zh-CN': '没有任何内容' },
        { 'en-US': 'there is one', 'zh-CN': '有一个' },
        { 'en-US': 'there are a few', 'zh-CN': '有几个' },

        // ---------------------------------------------------------------- 通用按钮（补）
        { 'en-US': 'OK', 'zh-CN': '确定' },
        { 'en-US': 'Create', 'zh-CN': '创建' },
        { 'en-US': 'Save', 'zh-CN': '保存' },
        { 'en-US': 'Send', 'zh-CN': '发送' },
        { 'en-US': 'Start', 'zh-CN': '开始' },
        { 'en-US': 'Activate', 'zh-CN': '激活' },
        { 'en-US': 'Refresh', 'zh-CN': '刷新' },
        { 'en-US': 'Enter name:', 'zh-CN': '输入名称：' },

        // ---------------------------------------------------------------- 通用字段（补）
        { 'en-US': 'Type', 'zh-CN': '类型' },
        { 'en-US': 'Shard', 'zh-CN': '位面' },
        { 'en-US': 'Tick', 'zh-CN': 'tick' },
        { 'en-US': 'Description', 'zh-CN': '描述' },
        { 'en-US': 'Change', 'zh-CN': '变更' },
        { 'en-US': 'Date', 'zh-CN': '日期' },
        { 'en-US': 'Month', 'zh-CN': '月' },
        { 'en-US': 'Year', 'zh-CN': '年' },
        { 'en-US': 'Creep', 'zh-CN': 'Creep' },
        { 'en-US': 'Spawn', 'zh-CN': 'Spawn' },
        { 'en-US': 'Player', 'zh-CN': '玩家' },
        { 'en-US': 'Rank', 'zh-CN': '排名' },
        { 'en-US': 'Search by name', 'zh-CN': '按名称搜索' },
        { 'en-US': 'YOUR RANK', 'zh-CN': '你的排名' },
        { 'en-US': 'Expansion Rank', 'zh-CN': '扩张排名' },
        { 'en-US': 'Power Rank', 'zh-CN': 'Power 排名' },
        { 'en-US': 'Power points', 'zh-CN': 'Power 点数' },
        { 'en-US': 'Power enabled:', 'zh-CN': 'Power 启用：' },
        { 'en-US': 'Density:', 'zh-CN': '密度：' },
        { 'en-US': 'Hide sent', 'zh-CN': '隐藏已发送' },
        { 'en-US': 'Markdown', 'zh-CN': 'Markdown' },
        { 'en-US': 'GitHub', 'zh-CN': 'GitHub' },
        { 'en-US': 'Steam', 'zh-CN': 'Steam' },
        { 'en-US': 'Market fee', 'zh-CN': '市场费用' },
        { 'en-US': 'Market API', 'zh-CN': '市场 API' },
        { 'en-US': 'Safe mode', 'zh-CN': '安全模式' },
        { 'en-US': 'POWER', 'zh-CN': 'POWER' },
        { 'en-US': 'GCL', 'zh-CN': 'GCL' },
        { 'en-US': 'GPL', 'zh-CN': 'GPL' },

        // ---------------------------------------------------------------- 排行榜说明
        { 'en-US': 'The leaderboard of players expansion during a month. You earn rating points for upgrading any of your Controllers.', 'zh-CN': '每月玩家扩张排行榜。升级任意控制器可以获得评级积分。' },
        { 'en-US': 'The leaderboard of power gained during a month. You earn rating points for processing power in your Power Spawns.', 'zh-CN': '每月 Power 获取排行榜。在 Power Spawn 中加工 Power 可以获得评级积分。' },
        { 'en-US': 'In the end of the month, your rank is reset.', 'zh-CN': '每月底排名会重置。' },

        // ---------------------------------------------------------------- 世界地图 / 位面
        { 'en-US': 'Check out alpha version of the new world map with support of Decorations and Map Visuals (coming soon)', 'zh-CN': '看看新版世界地图的 alpha 版本，支持装饰与地图视觉效果（即将推出）' },
        { 'en-US': 'World shards are isolated from each other and run your code separately. Your creeps can travel between them using special portals.', 'zh-CN': '位面之间互相隔离，各自独立运行你的代码。你的 creep 可以通过特殊传送门在位面之间穿行。' },
        { 'en-US': 'Loading replay...', 'zh-CN': '正在加载回放...' },
        { 'en-US': 'Replay not found', 'zh-CN': '未找到回放' },
        { 'en-US': 'Room not found', 'zh-CN': '未找到房间' },
        { 'en-US': 'Room', 'zh-CN': '房间' },

        // ---------------------------------------------------------------- 表单校验
        { 'en-US': 'Must be a valid e-mail address.', 'zh-CN': '请输入有效的邮箱地址。' },
        { 'en-US': 'This e-mail is already used by another user.', 'zh-CN': '该邮箱已被其他用户使用。' },
        { 'en-US': 'Minimum 8 characters.', 'zh-CN': '至少 8 个字符。' },
        { 'en-US': 'Please include at least one non-numeric character.', 'zh-CN': '请至少包含一个非数字字符。' },
        { 'en-US': 'Rate limiting will be turned off for 2 hours.', 'zh-CN': '速率限制将关闭 2 小时。' },

        // ---------------------------------------------------------------- 大厅文案（补）
        { 'en-US': 'Stake your claim in a huge, constantly expanding, persistent world, and develop your colony as you compete with other players for control over the territory.', 'zh-CN': '在广袤、持续扩张的永恒世界中选择落脚点，与其他玩家争夺领土、发展你的殖民地。' },
        { 'en-US': 'There are no spawns, structures, and base in this mode. Instead, each player has 4 immortal gladiators that keep constantly respawning in portals. Find and transfer back to the portals energy lying in the rooms, and prevent others from doing the same!', 'zh-CN': '这个模式里没有 spawn、建筑和基地。每位玩家有 4 名不死的角斗士，会不断在传送门中重生。在房间里找到散落的能量并带回传送门，同时阻止别人这么做！' },
        { 'en-US': 'EARLY PREVIEW STARTS ON MAY 20', 'zh-CN': '抢先体验 5 月 20 日开始' },
        { 'en-US': 'by', 'zh-CN': '由' },
        { 'en-US': 'New subscription available!', 'zh-CN': '有新订阅可用！' },

        // ---------------------------------------------------------------- 带变量的短句（正则）
        {
            'en-US': /^Room ([EW]\d+[NS]\d+)$/,
            'zh-CN': (text: string) => text.replace(/^Room (.+)$/, '房间 $1')
        },
        {
            'en-US': /^Novice area \((.+)\)$/,
            'zh-CN': (text: string) => text.replace(/^Novice area \((.+)\)$/, '新手区（剩余 $1）')
        },
        {
            'en-US': /^Respawn area \((.+)\)$/,
            'zh-CN': (text: string) => text.replace(/^Respawn area \((.+)\)$/, '重生区（剩余 $1）')
        },
        {
            'en-US': /^(\d+ rooms?)$/,
            'zh-CN': (text: string) => text.replace(/^(\d+) rooms?$/, '$1 个房间')
        },
        {
            'en-US': /^(\d+) on shard(\d+)$/,
            'zh-CN': (text: string) => text.replace(/^(\d+) on shard(\d+)$/, '$1 个位面 $2')
        },
        {
            'en-US': /^You have (\d+) days? left$/,
            'zh-CN': (text: string) => text.replace(/^You have (\d+) days? left$/, '你还有 $1 天')
        },
        {
            'en-US': /^Less than a day$/,
            'zh-CN': '不到一天'
        },
        {
            'en-US': /^in (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
            'zh-CN': (text: string) => {
                const months: MultipleMap = {
                    January: '1 月',
                    February: '2 月',
                    March: '3 月',
                    April: '4 月',
                    May: '5 月',
                    June: '6 月',
                    July: '7 月',
                    August: '8 月',
                    September: '9 月',
                    October: '10 月',
                    November: '11 月',
                    December: '12 月'
                }
                return text.replace(
                    /^in ([A-Z][a-z]+) (\d{4})$/,
                    (_all, month: string, year: string) => `${year} 年 ${months[month] ?? month}`
                )
            }
        },
        {
            'en-US': /^on shard(\d+)$/,
            'zh-CN': (text: string) => text.replace(/^on shard(\d+)$/, '（位面 $1）')
        },
        {
            'en-US': /^shard(\d+) \/ room ([EW]\d+[NS]\d+)$/,
            'zh-CN': (text: string) => text.replace(/^shard(\d+) \/ room ([EW]\d+[NS]\d+)$/, '位面 $1 / 房间 $2')
        },
        { 'en-US': 'Unlock CPU', 'zh-CN': '解锁 CPU' },
        { 'en-US': 'Switch to', 'zh-CN': '切换到' },
        { 'en-US': 'new!', 'zh-CN': '新!' },

        // ---------------------------------------------------------------- 输入框 / 按钮的提示文案（属性）
        { 'en-US': 'Hide/show (Alt+Enter)', 'zh-CN': '显示/隐藏（Alt+Enter）' },
        { 'en-US': 'New window', 'zh-CN': '新窗口' },
        { 'en-US': 'Branch name', 'zh-CN': '分支名称' },
        { 'en-US': 'First page', 'zh-CN': '首页' },
        { 'en-US': 'Previous page', 'zh-CN': '上一页' },
        { 'en-US': 'Next page', 'zh-CN': '下一页' },
        { 'en-US': 'Last page', 'zh-CN': '末页' },
        { 'en-US': 'Room Overview', 'zh-CN': '房间总览' },
        { 'en-US': 'Search by room or player name...', 'zh-CN': '按房间或玩家名搜索...' },
        { 'en-US': 'GitHub Integration', 'zh-CN': 'GitHub 集成' },
        { 'en-US': 'Select repository', 'zh-CN': '选择仓库' },
        { 'en-US': 'Folder', 'zh-CN': '文件夹' },
        { 'en-US': 'Runtime', 'zh-CN': '运行时' },
        { 'en-US': 'Please Select', 'zh-CN': '请选择' },
        { 'en-US': 'Enter new message...', 'zh-CN': '输入新消息...' },
        { 'en-US': 'Privacy Policy', 'zh-CN': '隐私政策' },
        { 'en-US': 'Please leave your feature request in', 'zh-CN': '请把功能建议留在' },
        { 'en-US': 'Read blog post', 'zh-CN': '阅读博客文章' },
        { 'en-US': 'Rewards', 'zh-CN': '奖励' },
        { 'en-US': 'Start tutorial', 'zh-CN': '开始教程' },
        { 'en-US': 'Try your scripts in a simulated room', 'zh-CN': '在模拟房间中试试你的脚本' },
        { 'en-US': 'You can use our', 'zh-CN': '你可以使用我们的' },
        { 'en-US': 'You have exceeded shard CPU limit', 'zh-CN': '你已超过该位面的 CPU 上限' },
        { 'en-US': 'Free Themes', 'zh-CN': '免费主题' },
        { 'en-US': 'Item Shop', 'zh-CN': '物品商店' },
        { 'en-US': 'Just getting started?', 'zh-CN': '刚上手？' },
        { 'en-US': 'cancel', 'zh-CN': '取消' },
        { 'en-US': '🚧 Under Development', 'zh-CN': '🚧 开发中' },
        {
            'en-US': '— there’s no Memory, since you can store direct references to objects across ticks.',
            'zh-CN': '—— 这里没有 Memory，因为你可以跨 tick 直接保存对象引用。'
        },
        {
            'en-US': 'It is another title in the same franchise that brings the familiar “script your creeps”',
            'zh-CN': '这是同一系列的另一款作品，带来了熟悉的「用代码指挥 creep」体验'
        }
    ]
}

export default content
