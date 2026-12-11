/**
 * 大厅 / 主菜单 / 赛季 / 竞技场 / 生存 / Power 时代。
 *
 * 2021 年之后客户端把主菜单和赛季大厅换成了新的组件（app2），
 * 这里的条目基本都是从 app2 的模板里扒出来的，v1 词典里没有。
 */
const content: PageContent = {
    hashs: ['#!/'],
    content: [
        // ---------------------------------------------------------------- 顶栏菜单
        { 'en-US': 'Main menu', 'zh-CN': '主菜单' },
        { 'en-US': 'Seasons Overview', 'zh-CN': '赛季总览' },
        { 'en-US': 'Simulation', 'zh-CN': '模拟' },
        { 'en-US': 'Simulation mode', 'zh-CN': '模拟模式' },
        { 'en-US': 'Tutorial', 'zh-CN': '教程', reuse: true },
        { 'en-US': 'Chat', 'zh-CN': '聊天' },
        { 'en-US': 'News', 'zh-CN': '新闻' },
        { 'en-US': 'Other resources', 'zh-CN': '其他资源' },
        { 'en-US': 'This is the Public Test Realm. This server is intended for testing purposes only.', 'zh-CN': '这里是公共测试服务器，仅用于测试目的。' },
        { 'en-US': 'Back to main realm', 'zh-CN': '返回主服务器' },

        // ---------------------------------------------------------------- 世界 / 赛季入口
        { 'en-US': 'Persistent World', 'zh-CN': '永恒世界' },
        { 'en-US': 'World', 'zh-CN': '世界', reuse: true },
        { 'en-US': 'Develop your colony and make your mark', 'zh-CN': '发展你的殖民地，' },
        { 'en-US': 'in the history of this huge everlasting world.', 'zh-CN': '在这个广袤的永恒世界里留下你的名字。' },
        { 'en-US': 'Season world', 'zh-CN': '赛季世界' },
        { 'en-US': 'Seasonal World', 'zh-CN': '赛季世界' },
        { 'en-US': 'Screeps: Arena', 'zh-CN': 'Screeps：竞技场' },
        { 'en-US': 'A new season every 3 months', 'zh-CN': '每 3 个月一个新赛季' },
        { 'en-US': 'Start from a clean slate', 'zh-CN': '从零开始' },
        { 'en-US': 'on equal footing with other players', 'zh-CN': '与其他玩家站在同一起跑线上' },
        { 'en-US': 'single guaranteed code instance', 'zh-CN': '独立保障的代码实例' },
        { 'en-US': 'super-fast pace', 'zh-CN': '超快节奏' },
        { 'en-US': '2x faster ticks', 'zh-CN': 'tick 速度翻倍' },
        { 'en-US': 'ticks per hour', 'zh-CN': 'tick/小时' },
        { 'en-US': 'with no time limit', 'zh-CN': '没有时间限制' },
        { 'en-US': 'and finish within seconds.', 'zh-CN': '并在几秒内完成。' },
        { 'en-US': 'Matches run at a', 'zh-CN': '对局速度：' },
        { 'en-US': 'Each match is executed with a', 'zh-CN': '每局使用' },
        { 'en-US': 'and compete for valuable rewards.', 'zh-CN': '并争夺丰厚奖励。' },
        { 'en-US': 'for World owners', 'zh-CN': '供世界服玩家' },
        { 'en-US': 'View first season', 'zh-CN': '查看第一赛季' },
        { 'en-US': 'Season access cost', 'zh-CN': '赛季准入费用' },
        { 'en-US': 'Get Access', 'zh-CN': '获取资格' },
        { 'en-US': 'How many days to activate?', 'zh-CN': '要激活多少天？' },
        { 'en-US': 'The offer is limited:', 'zh-CN': '限时优惠：' },
        {
            'en-US': /^Do you want to get access to Season (.+)\?$/,
            'zh-CN': (text: string) => text.replace(/^Do you want to get access to Season (.+)\?$/, '要获取赛季 $1 的访问资格吗？')
        },
        {
            'en-US': /^How many days to activate\?$/,
            'zh-CN': '要激活多少天？'
        },
        { 'en-US': 'Season Controller Decoration', 'zh-CN': '赛季控制器装饰' },
        { 'en-US': 'Season Graffiti Decoration', 'zh-CN': '赛季涂鸦装饰' },
        { 'en-US': 'Season Wall+Floor Decoration', 'zh-CN': '赛季墙面+地板装饰' },

        // ---------------------------------------------------------------- 竞技场
        { 'en-US': 'Arena', 'zh-CN': '竞技场', reuse: true },
        { 'en-US': 'Play against others in a confined arena fighting for energy and points.', 'zh-CN': '在封闭竞技场中与他人对战，争夺能量和积分。' },
        { 'en-US': 'concept from a new angle: a fast-paced, 1v1 match-based PvP arena.', 'zh-CN': '换个角度看游戏：快节奏的 1v1 对战竞技场。' },
        { 'en-US': 'Welcome to the Arena!', 'zh-CN': '欢迎来到竞技场！' },
        { 'en-US': 'No results yet', 'zh-CN': '暂无战绩' },
        { 'en-US': 'Season:', 'zh-CN': '赛季：' },
        { 'en-US': 'Your Rank', 'zh-CN': '你的排名' },

        // ---------------------------------------------------------------- 生存
        { 'en-US': 'Survival', 'zh-CN': '生存' },
        { 'en-US': 'Defend from NPC creeps, wave after wave, trying to stay as long as you can.', 'zh-CN': '抵御一波波 NPC creep 的进攻，尽可能坚持更久。' },
        { 'en-US': 'Defend from computer-lead creeps, wave after wave, trying to stay as long as you can.', 'zh-CN': '抵御一波波电脑控制的 creep，尽可能坚持更久。' },
        { 'en-US': 'Duel', 'zh-CN': '决斗' },
        { 'en-US': 'Fight with a random player opponent 1 vs 1 until any of you wins.', 'zh-CN': '与随机玩家进行 1v1 对决，直到一方获胜。' },

        // ---------------------------------------------------------------- Power 时代
        { 'en-US': 'Manage Power Creeps', 'zh-CN': '管理 Power Creep' },
        { 'en-US': 'Power Creeps', 'zh-CN': 'Power Creep' },
        { 'en-US': 'Power creeps', 'zh-CN': 'Power Creep' },
        { 'en-US': 'Power Era on Screeps has begun!', 'zh-CN': 'Screeps 的 Power 时代已经开启！' },
        { 'en-US': 'Jump into Power Era', 'zh-CN': '进入 Power 时代' },
        { 'en-US': 'You have no Power Creeps yet.', 'zh-CN': '你还没有 Power Creep。' },
        { 'en-US': 'You need 1 free Power Level in your account to create a new Power Creep.', 'zh-CN': '你需要账户里有 1 点空闲 Power 等级才能创建新的 Power Creep。' },
        { 'en-US': 'You need to have a Power Spawn in the world.', 'zh-CN': '你需要世界里有一个 Power Spawn。' },
        { 'en-US': 'Your Power Level should be less than 3.', 'zh-CN': '你的 Power 等级应低于 3。' },
        { 'en-US': 'The first Power Creep class is', 'zh-CN': '第一个 Power Creep 职业是' },
        { 'en-US': 'to spawn your first Power Creep!', 'zh-CN': '以孵化你的第一个 Power Creep！' },
        { 'en-US': 'available now: Operator', 'zh-CN': '现已可用：Operator' },
        { 'en-US': 'lose 1 Power Level', 'zh-CN': '失去 1 点 Power 等级' },
        { 'en-US': 'Upgrade your Global Power level to 3 immediately', 'zh-CN': '立即将全局 Power 等级提升到 3' },
        { 'en-US': 'Select class', 'zh-CN': '选择职业' },
        { 'en-US': 'operator', 'zh-CN': 'operator' },
        { 'en-US': 'executor', 'zh-CN': 'executor' },
        { 'en-US': 'commander', 'zh-CN': 'commander' },

        // ---------------------------------------------------------------- 赛季概览 / 总览
        { 'en-US': 'Rooms:', 'zh-CN': '房间：' },
        { 'en-US': 'GCL', 'zh-CN': 'GCL' },
        { 'en-US': 'GPL', 'zh-CN': 'GPL' },
        { 'en-US': 'Global Power Level', 'zh-CN': '全局 Power 等级' },
        { 'en-US': 'No rank', 'zh-CN': '暂无排名' },
        { 'en-US': 'Leaderboards', 'zh-CN': '排行榜' },
        { 'en-US': 'View leaderboard', 'zh-CN': '查看排行榜', reuse: true },
        { 'en-US': 'not available', 'zh-CN': '不可用' },
        { 'en-US': 'Energy harvested', 'zh-CN': '采集的能量' },
        { 'en-US': 'Construction points', 'zh-CN': '建造点数' },
        { 'en-US': 'Control points', 'zh-CN': '控制点数' },
        { 'en-US': 'Energy spent on creeps', 'zh-CN': '用于 creep 的能量' },
        { 'en-US': 'Creeps produced', 'zh-CN': '生产的 creep' },
        { 'en-US': 'Creeps lost', 'zh-CN': '损失的 creep' },
        { 'en-US': 'Power processed', 'zh-CN': '加工的 Power' },
        { 'en-US': 'Graph', 'zh-CN': '图表' },
        { 'en-US': 'Owner:', 'zh-CN': '所有者：' },
        { 'en-US': 'View room', 'zh-CN': '查看房间' },

        // ---------------------------------------------------------------- 世界 / 赛季入口的补充文案
        { 'en-US': 'Choose a room to found your colony.', 'zh-CN': '选择一个房间建立你的殖民地。' },
        { 'en-US': 'Choose room', 'zh-CN': '选择房间' },
        { 'en-US': 'The room should meet the following requirements:', 'zh-CN': '房间需要满足以下条件：' },
        { 'en-US': 'See tips how to choose', 'zh-CN': '查看选址技巧' },
        { 'en-US': 'Start server', 'zh-CN': '启动服务器' },
        { 'en-US': 'Save server', 'zh-CN': '保存服务器' },
        { 'en-US': 'Private server', 'zh-CN': '私有服务器' },
        { 'en-US': 'Community servers', 'zh-CN': '社区服务器' },
        { 'en-US': 'Do you want your server to be added to this list?', 'zh-CN': '想把你的服务器加到这个列表里吗？' },
        { 'en-US': 'for World owners', 'zh-CN': '供世界服玩家' },
        { 'en-US': 'in your account!', 'zh-CN': '已经到账！' },

        // ---------------------------------------------------------------- 赛季装饰 / 像素
        { 'en-US': 'Pixels', 'zh-CN': '像素' },
        { 'en-US': 'Pixelization Deluxe Upgrade', 'zh-CN': '像素化豪华升级' },
        { 'en-US': 'Pixelization is available', 'zh-CN': '可以像素化了' },
        { 'en-US': 'Only decorations from this set will be pixelized, at no extra cost.', 'zh-CN': '只有这套装饰会被像素化，不额外收费。' },
        { 'en-US': 'Only decorations from this set will be pixelized, but the cost will be higher.', 'zh-CN': '只有这套装饰会被像素化，但费用更高。' },
        { 'en-US': 'Congratulations! You have pixelized new decorations!', 'zh-CN': '恭喜！你像素化了新的装饰！' },
        {
            'en-US': 'Сongratulations! You have successfully purchased this decorations.',
            'zh-CN': '恭喜！你已成功购买这些装饰。'
        },
        { 'en-US': 'This room already has an active decoration', 'zh-CN': '这个房间已经有生效中的装饰' },
        { 'en-US': 'You can choose this icon as your account badge.', 'zh-CN': '你可以把这个图标设为账号徽章。' },
        { 'en-US': 'You can place this image as a graffiti on walls.', 'zh-CN': '你可以把这张图作为墙面涂鸦。' },
        { 'en-US': 'You can place this image as a room-wide floor texture.', 'zh-CN': '你可以把这张图作为整个房间的地板纹理。' },
        { 'en-US': 'You can place this image as a room-wide wall texture.', 'zh-CN': '你可以把这张图作为整个房间的墙面纹理。' },
        { 'en-US': 'You can place this image as a room-wide texture.', 'zh-CN': '你可以把这张图作为整个房间的纹理。' },
        { 'en-US': 'You can use this image to decorate your objects.', 'zh-CN': '你可以用这张图装饰你的建筑。' },
        { 'en-US': 'You can use this image to decorate your creeps.', 'zh-CN': '你可以用这张图装饰你的 creep。' },
        { 'en-US': 'You have reached the maximum creep level', 'zh-CN': '你的 creep 等级已达上限' }
    ]
}

export default content
