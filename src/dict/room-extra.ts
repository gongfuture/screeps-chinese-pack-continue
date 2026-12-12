/**
 * 房间界面补充词典：创建 creep、显示器、Power 技能说明、回放、竞技场激活等。
 */
const content: PageContent = {
    hashs: ['#!/'],
    content: [
        // ---------------------------------------------------------------- creep 创建 / 属性
        { 'en-US': 'Create Creep', 'zh-CN': '创建 creep', reuse: true },
        { 'en-US': 'Create creep', 'zh-CN': '创建 creep', reuse: true },
        { 'en-US': 'Create new creep', 'zh-CN': '创建新的 creep' },
        { 'en-US': 'Body:', 'zh-CN': '部件：' },
        { 'en-US': 'MOVE', 'zh-CN': 'MOVE 移动' },
        { 'en-US': 'WORK', 'zh-CN': 'WORK 工作' },
        { 'en-US': 'CARRY', 'zh-CN': 'CARRY 运输' },
        { 'en-US': 'ATTACK', 'zh-CN': 'ATTACK 攻击' },
        { 'en-US': 'RANGED_ATTACK', 'zh-CN': 'RANGED_ATTACK 远程' },
        { 'en-US': 'HEAL', 'zh-CN': 'HEAL 治疗' },
        { 'en-US': 'CLAIM', 'zh-CN': 'CLAIM 占领' },
        { 'en-US': 'TOUGH', 'zh-CN': 'TOUGH 坚韧' },
        { 'en-US': 'You have reached the maximum creep level', 'zh-CN': '你的 creep 等级已达上限' },
        { 'en-US': 'cannot be spawned:', 'zh-CN': '无法孵化：' },
        { 'en-US': 'This creep is being deleted', 'zh-CN': '这个 creep 正在被删除' },
        { 'en-US': 'This creep will be deleted soon', 'zh-CN': '这个 creep 即将被删除' },
        { 'en-US': 'This action cannot be undone without deleting the creep.', 'zh-CN': '不删除该 creep 就无法撤销此操作。' },
        { 'en-US': 'Name must not be match', 'zh-CN': '名称不能匹配' },

        // ---------------------------------------------------------------- 房间显示设置
        { 'en-US': 'Spawns', 'zh-CN': 'Spawn' },
        { 'en-US': 'Source Keeper', 'zh-CN': '能量源守护者' },
        { 'en-US': 'Show map visuals', 'zh-CN': '显示地图视觉效果' },
        { 'en-US': 'Show player units', 'zh-CN': '显示玩家单位' },
        { 'en-US': 'Highlight claimable areas', 'zh-CN': '高亮可占领区域' },
        { 'en-US': 'Room', 'zh-CN': '房间' },
        { 'en-US': 'Reservation:', 'zh-CN': '预定：' },
        { 'en-US': 'Reserved rooms', 'zh-CN': '已预定房间' },
        { 'en-US': 'My rooms', 'zh-CN': '我的房间' },
        { 'en-US': 'Random Room', 'zh-CN': '随机房间' },
        { 'en-US': 'No rooms found using this criteria', 'zh-CN': '没有符合该条件的房间' },
        { 'en-US': 'You can enter multiple filters.', 'zh-CN': '可以填写多个筛选条件。' },
        { 'en-US': 'Target room:', 'zh-CN': '目标房间：' },

        // ---------------------------------------------------------------- 代码编辑器 / 回放
        { 'en-US': 'This pop-up editor is out of sync. Please re-open the editor.', 'zh-CN': '这个弹出编辑器已失步，请重新打开编辑器。' },
        { 'en-US': 'Clone branch', 'zh-CN': '克隆分支' },
        { 'en-US': 'This branch will be cloned to the new branch. Please enter a new branch name:', 'zh-CN': '该分支将被克隆到新分支，请输入新分支名：' },
        { 'en-US': 'Loading replay...', 'zh-CN': '正在加载回放...' },
        { 'en-US': 'Replay not found', 'zh-CN': '未找到回放' },

        // ---------------------------------------------------------------- 竞技场激活弹窗
        { 'en-US': 'The Arena Mode activation', 'zh-CN': '竞技场模式的激活码' },
        { 'en-US': 'For testing purposes, we have temporary limited access only to the', 'zh-CN': '为了测试，我们暂时只开放给' },
        { 'en-US': 'Indiegogo campaign', 'zh-CN': 'Indiegogo 众筹' },
        { 'en-US': 'backers. Please enter your activation code sent at your email here:', 'zh-CN': '的支持者。请在这里输入发送到你邮箱的激活码：' },
        { 'en-US': 'If you did not fund the campaign, but feel that you still have to access the Arena, please email us at', 'zh-CN': '如果你没有参加众筹但仍希望使用竞技场，请发邮件到' },

        // ---------------------------------------------------------------- Power 技能描述（句子被拆成「前缀 + 数值」两段）
        { 'en-US': 'Effect duration', 'zh-CN': '效果持续时间' },
        { 'en-US': 'Consumes', 'zh-CN': '消耗' },
        { 'en-US': 'Range', 'zh-CN': '范围' },
        { 'en-US': 'Instantly fill', 'zh-CN': '立即填充' },
        { 'en-US': 'Pause energy regeneration.', 'zh-CN': '暂停能量再生。' },
        { 'en-US': 'Pause spawning process.', 'zh-CN': '暂停孵化进程。' },
        { 'en-US': 'Grant unlimited range.', 'zh-CN': '拥有无限射程。' },
        { 'en-US': 'Make a wall or rampart tile invulnerable to all creep attacks and powers.', 'zh-CN': '使一格墙或壁垒免疫所有 creep 攻击与 Power 技能。' },
        { 'en-US': 'hits. Cannot be used on top of another rampart.', 'zh-CN': '点伤害。不能叠加在另一个壁垒上。' },
        { 'en-US': 'Create a temporary non-repairable rampart structure on the same square with', 'zh-CN': '在同一格创建一个临时的不可修复壁垒，拥有' },
        { 'en-US': 'Increase capacity by', 'zh-CN': '容量提升' },
        { 'en-US': 'Increase damage, repair and heal amount by', 'zh-CN': '伤害、维修与治疗量提升' },
        { 'en-US': 'Increase power processing speed of a Power Spawn by', 'zh-CN': 'Power Spawn 的 Power 加工速度提升' },
        { 'en-US': 'Increase reaction amount by', 'zh-CN': '反应产量提升' },
        { 'en-US': 'Decrease transfer energy cost and cooldown by', 'zh-CN': '传输能量消耗与冷却减少' },
        { 'en-US': 'Reduce effectiveness by', 'zh-CN': '效果降低' },
        { 'en-US': 'Reduce spawn time by', 'zh-CN': '孵化时间减少' },
        { 'en-US': 'No cooldown.', 'zh-CN': '无冷却。' },

        // ---------------------------------------------------------------- 城墙 / 建筑
        { 'en-US': 'Create a temporary non-repairable rampart structure on the same square with', 'zh-CN': '在同一格创建一个临时的不可修复壁垒，拥有' },
        { 'en-US': 'Block withdrawing resources from the terminal.', 'zh-CN': '禁止从终端取出资源。' },
        { 'en-US': 'Factory production', 'zh-CN': '工厂生产' },
        { 'en-US': 'Lab production', 'zh-CN': '实验室生产' },
        { 'en-US': 'Mineral:', 'zh-CN': '矿物：' },
        { 'en-US': 'Sign:', 'zh-CN': '签名：' },
        { 'en-US': 'Safe mode', 'zh-CN': '安全模式' },
        { 'en-US': 'Regenerate', 'zh-CN': '重新生成' },

        // ---------------------------------------------------------------- 房间状态 / 工具按钮
        { 'en-US': 'WAITING FOR DATA', 'zh-CN': '等待数据中' },
        { 'en-US': 'Too many tabs opened', 'zh-CN': '打开的标签页太多了' },
        { 'en-US': 'NO DATA', 'zh-CN': '暂无数据' },
        { 'en-US': 'Try to choose another game tick', 'zh-CN': '试试选择另一个游戏 tick' },
        { 'en-US': 'using the timeline at the top', 'zh-CN': '使用顶部的时间轴' },
        { 'en-US': 'Room is not available yet', 'zh-CN': '房间还不可用' },
        { 'en-US': 'Leave simulation', 'zh-CN': '退出模拟' },
        { 'en-US': 'Share', 'zh-CN': '分享' },
        { 'en-US': 'Copy', 'zh-CN': '复制' },
        { 'en-US': 'Select your room', 'zh-CN': '选择你的房间' },
        { 'en-US': 'Another area', 'zh-CN': '其他区域' },
        {
            'en-US': /^Speed: (.+) tick\/s$/,
            'zh-CN': (text: string) => text.replace(/^Speed: (.+) tick\/s$/, '速度：$1 tick/秒')
        },
        {
            'en-US': /^Tick # ?(.+)$/,
            'zh-CN': (text: string) => text.replace(/^Tick # ?(.+)$/, 'Tick #$1')
        },

        // ---------------------------------------------------------------- 显示设置里的建筑名
        { 'en-US': 'Container', 'zh-CN': '集装箱' },
        { 'en-US': 'Controller', 'zh-CN': '控制器' },
        { 'en-US': 'C. Wall', 'zh-CN': '城墙' },
        { 'en-US': 'Deposit', 'zh-CN': '沉积物' },
        { 'en-US': 'Extension', 'zh-CN': '扩展' },
        { 'en-US': 'Extractor', 'zh-CN': '抽取器' },
        { 'en-US': 'Factory', 'zh-CN': '工厂' },
        { 'en-US': 'Keeper Lair', 'zh-CN': '守护者巢穴' },
        { 'en-US': 'Lab', 'zh-CN': '实验室' },
        { 'en-US': 'Link', 'zh-CN': '连接器' },
        { 'en-US': 'Mineral', 'zh-CN': '矿物' },
        { 'en-US': 'Nuker', 'zh-CN': '核弹发射井' },
        { 'en-US': 'Observer', 'zh-CN': '观察者' },
        { 'en-US': 'Power Bank', 'zh-CN': 'Power Bank' },
        { 'en-US': 'Power Spawn', 'zh-CN': 'Power Spawn' },
        { 'en-US': 'Rampart', 'zh-CN': '壁垒' },
        { 'en-US': 'Road', 'zh-CN': '道路' },
        { 'en-US': 'Source', 'zh-CN': '能量源' },
        { 'en-US': 'Storage', 'zh-CN': '仓库' },
        { 'en-US': 'Swamp', 'zh-CN': '沼泽' },
        { 'en-US': 'Terminal', 'zh-CN': '终端' },
        { 'en-US': 'Tower', 'zh-CN': '塔' },
        { 'en-US': 'Wall', 'zh-CN': '墙' },
        { 'en-US': 'Invader', 'zh-CN': '入侵者' },
        { 'en-US': 'Player 1', 'zh-CN': '玩家 1' },
        { 'en-US': 'Store', 'zh-CN': '存储' },
        { 'en-US': 'Empty', 'zh-CN': '空' },

        // ---------------------------------------------------------------- 房间操作 / 时间轴
        { 'en-US': 'Place your spawn', 'zh-CN': '放置你的 spawn' },
        { 'en-US': 'Choose location', 'zh-CN': '选择位置' },
        { 'en-US': 'about safe mode', 'zh-CN': '关于安全模式' },
        { 'en-US': 'Restore', 'zh-CN': '恢复' },
        { 'en-US': 'Overlay:', 'zh-CN': '叠加显示：' },
        { 'en-US': 'Rotate creep on click', 'zh-CN': '点击时旋转 creep' },
        { 'en-US': 'Update object', 'zh-CN': '更新对象' },
        { 'en-US': 'Auto create creeps', 'zh-CN': '自动创建 creep' },
        { 'en-US': 'View / Pan', 'zh-CN': '查看 / 拖动' },
        { 'en-US': 'View', 'zh-CN': '查看' },
        { 'en-US': 'Previous tick', 'zh-CN': '上一个 tick' },
        { 'en-US': 'Next tick', 'zh-CN': '下一个 tick' },
        { 'en-US': 'Play / Pause', 'zh-CN': '播放 / 暂停' },
        { 'en-US': 'Decrease speed', 'zh-CN': '减速' },
        { 'en-US': 'Increase speed', 'zh-CN': '加速' },
        {
            'en-US': /^([-+]\d+) ticks$/,
            'zh-CN': (text: string) => {
                const m = /^([-+])(\d+) ticks$/.exec(text)
                if (!m) return text
                return `${m[1] === '-' ? '后退' : '前进'} ${m[2]} tick`
            }
        }

    ]
}

export default content
