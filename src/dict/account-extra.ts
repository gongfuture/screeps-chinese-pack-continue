/**
 * 账号 / 订阅 / CPU / 注册 / 找回密码 / 邀请 / 消息 相关补充词典。
 */
const content: PageContent = {
    hashs: ['#!/'],
    content: [
        // ---------------------------------------------------------------- 账号
        { 'en-US': 'Steam', 'zh-CN': 'Steam' },
        { 'en-US': 'GitHub', 'zh-CN': 'GitHub' },
        { 'en-US': 'Sync from:', 'zh-CN': '同步自：' },
        { 'en-US': 'Reset', 'zh-CN': '重置' },
        { 'en-US': 'Sync', 'zh-CN': '同步' },
        { 'en-US': 'Memory segments', 'zh-CN': '内存分段' },
        { 'en-US': 'Specify memory segments IDs separated by a comma or space. Leave blank to allow access to all memory segments.', 'zh-CN': '用逗号或空格分隔内存分段 ID。留空表示允许访问所有内存分段。' },
        { 'en-US': 'Token:', 'zh-CN': '令牌：' },
        { 'en-US': 'Proceed', 'zh-CN': '继续' },
        { 'en-US': 'Success! You can close this window now.', 'zh-CN': '成功！现在可以关闭这个窗口了。' },
        { 'en-US': 'These settings control how your script is executed in runtime.', 'zh-CN': '这些设置控制你的脚本在运行时如何执行。' },
        { 'en-US': 'Virtual machine', 'zh-CN': '虚拟机' },

        // ---------------------------------------------------------------- 订阅
        { 'en-US': 'Lifetime', 'zh-CN': '终身' },
        { 'en-US': 'Inactive', 'zh-CN': '未激活' },
        { 'en-US': 'Next renewal:', 'zh-CN': '下次续费：' },
        { 'en-US': 'There is a problem with your Steam subscription', 'zh-CN': '你的 Steam 订阅有问题' },
        { 'en-US': 'View on Steam', 'zh-CN': '在 Steam 上查看' },
        { 'en-US': 'Order', 'zh-CN': '订单' },
        { 'en-US': 'Cancel subscription', 'zh-CN': '取消订阅' },
        { 'en-US': 'You have got', 'zh-CN': '你已获得' },
        { 'en-US': 'of game subscription time converted from your CPU Credits. Please note that once activated, you will not be able to suspend this subscription.', 'zh-CN': '的游戏订阅时长（由 CPU 点数转换而来）。注意：一旦激活，就无法暂停该订阅。' },
        { 'en-US': 'Manage your CPU', 'zh-CN': '管理你的 CPU' },
        { 'en-US': 'Manage CPU', 'zh-CN': '管理 CPU' },
        { 'en-US': 'CPU Credits', 'zh-CN': 'CPU 点数' },
        { 'en-US': 'Credits', 'zh-CN': '点数' },
        { 'en-US': '1 CPU Credit', 'zh-CN': '1 CPU 点数' },
        { 'en-US': '1ms CPU time limit', 'zh-CN': '1ms CPU 时间上限' },
        { 'en-US': 'Get more', 'zh-CN': '获取更多' },
        { 'en-US': 'CPU Limit', 'zh-CN': 'CPU 上限' },
        { 'en-US': 'CPU limit', 'zh-CN': 'CPU 上限' },
        { 'en-US': 'Off', 'zh-CN': '关闭' },
        { 'en-US': 'Blocked', 'zh-CN': '已阻断' },
        { 'en-US': 'Days Left', 'zh-CN': '剩余天数' },
        { 'en-US': 'Next charge date:', 'zh-CN': '下次扣费日期：' },
        { 'en-US': 'You have insufficient credits', 'zh-CN': '你的点数不足' },
        { 'en-US': '1 day', 'zh-CN': '1 天' },
        { 'en-US': 'are spent to execute your scripts on the game server on a daily basis. You can set a', 'zh-CN': '每天用于在游戏服务器上执行你的脚本。你可以设置一个' },
        { 'en-US': 'for scripts execution in the range between 20 and 300. You can change the value any time without limitation.', 'zh-CN': '作为脚本执行上限，范围 20 ~ 300，随时可以修改。' },
        { 'en-US': 'on your game tick execution within', 'zh-CN': '用于游戏 tick 执行，限制在' },
        { 'en-US': 'This item allows you to unlock full CPU in your account for 1 day.', 'zh-CN': '该物品可以让你的账号解锁 1 天的完整 CPU。' },
        { 'en-US': 'This will consume CPU from your bucket:', 'zh-CN': '这将从你的 CPU 储备中扣除：' },
        { 'en-US': 'Unused CPU left:', 'zh-CN': '剩余未用 CPU：' },
        { 'en-US': 'Re-assign CPU', 'zh-CN': '重新分配 CPU' },
        { 'en-US': 'CPU assigned', 'zh-CN': '已分配 CPU' },

        // ---------------------------------------------------------------- CPU 解锁 / Steam
        { 'en-US': 'CPU Unlock', 'zh-CN': 'CPU 解锁' },
        { 'en-US': 'Lifetime CPU Unlock', 'zh-CN': '永久 CPU 解锁' },
        { 'en-US': 'Unlock CPU for 7 days', 'zh-CN': '解锁 7 天 CPU' },
        { 'en-US': 'Buy more keys', 'zh-CN': '购买更多激活码' },
        { 'en-US': 'Access Keys', 'zh-CN': '访问密钥' },
        { 'en-US': 'Access keys', 'zh-CN': '访问密钥' },
        { 'en-US': 'Unlimited Access Keys', 'zh-CN': '无限访问密钥' },
        { 'en-US': 'Unlimited access', 'zh-CN': '无限访问' },
        { 'en-US': 'Steam license', 'zh-CN': 'Steam 授权' },
        { 'en-US': 'Your Steam key:', 'zh-CN': '你的 Steam 密钥：' },
        { 'en-US': 'Steam game license includes limited 20 CPU with no expiration', 'zh-CN': 'Steam 版游戏授权自带 20 CPU 上限，永不过期' },
        { 'en-US': 'You need a Steam license or full unlocked CPU to start playing in the Persistent World.', 'zh-CN': '你需要在 Steam 上拥有游戏，或解锁完整 CPU，才能在永恒世界里游玩。' },
        { 'en-US': 'Get full CPU permanently', 'zh-CN': '永久获得完整 CPU' },
        { 'en-US': 'Get full access to all', 'zh-CN': '完整访问全部' },
        { 'en-US': 'Transfer to Steam', 'zh-CN': '转移到 Steam' },
        { 'en-US': 'Transfering to Steam...', 'zh-CN': '正在转移到 Steam...' },
        { 'en-US': 'Taking from Steam...', 'zh-CN': '正在从 Steam 获取...' },
        { 'en-US': 'CPU Discount', 'zh-CN': 'CPU 折扣' },
        { 'en-US': '-10% discount', 'zh-CN': '9 折优惠' },
        { 'en-US': 'features once and for all', 'zh-CN': '永久解锁全部功能' },
        { 'en-US': 'Grants access to special features and events.', 'zh-CN': '可以访问特殊功能和活动。' },
        { 'en-US': 'Enter your coupon code', 'zh-CN': '输入你的优惠码' },
        { 'en-US': 'Coupon code is not valid', 'zh-CN': '优惠码无效' },

        // ---------------------------------------------------------------- 扣费提示
        {
            'en-US': /^You will be charged (.+) credits$/,
            'zh-CN': (text: string) => text.replace(/^You will be charged (.+) credits$/, '将扣除 $1 点数')
        },
        {
            'en-US': /^You will be refunded (.+) credits$/,
            'zh-CN': (text: string) => text.replace(/^You will be refunded (.+) credits$/, '将退还 $1 点数')
        },

        // ---------------------------------------------------------------- 注册 / 找回密码
        { 'en-US': 'Password Reset', 'zh-CN': '重置密码' },
        { 'en-US': 'Please specify your account e-mail address.', 'zh-CN': '请填写你的账号邮箱。' },
        { 'en-US': 'This e-mail does not exist.', 'zh-CN': '该邮箱不存在。' },
        { 'en-US': 'We have sent an e-mail to your account address with the instructions of how to change your password.', 'zh-CN': '我们已向你的账号邮箱发送了修改密码的说明。' },
        { 'en-US': 'Done!', 'zh-CN': '完成！' },
        { 'en-US': 'Your account has been activated!', 'zh-CN': '你的账号已激活！' },
        { 'en-US': 'Click the button below to proceed to the game.', 'zh-CN': '点击下面的按钮进入游戏。' },
        { 'en-US': 'Your email has been successfully verified.', 'zh-CN': '你的邮箱已验证成功。' },
        { 'en-US': 'Error', 'zh-CN': '错误' },
        { 'en-US': 'Please', 'zh-CN': '请' },
        { 'en-US': 'contact our support', 'zh-CN': '联系我们的客服' },
        { 'en-US': 'for further details.', 'zh-CN': '了解详情。' },
        { 'en-US': 'Change Password', 'zh-CN': '修改密码' },
        { 'en-US': 'Your New Password', 'zh-CN': '你的新密码' },
        { 'en-US': 'Must be at least 8 characters including at least one numeric letter.', 'zh-CN': '至少 8 个字符，且至少包含一个数字。' },
        { 'en-US': 'Only alphanumeric and special characters are allowed.', 'zh-CN': '只允许字母、数字和特殊字符。' },
        { 'en-US': 'Please include at least one numeric character.', 'zh-CN': '请至少包含一个数字。' },
        { 'en-US': 'Your password has been changed successfully.', 'zh-CN': '你的密码已修改成功。' },
        { 'en-US': 'New account registration is disabled on the Public Test Realm server.', 'zh-CN': '公共测试服务器已关闭新账号注册。' },
        { 'en-US': 'You can specify your e-mail later in your account settings.', 'zh-CN': '你可以稍后在账号设置里填写邮箱。' },
        { 'en-US': "I don't want to use in-game notifications", 'zh-CN': '我不想使用游戏内通知' },
        { 'en-US': 'I have an account at screeps.com', 'zh-CN': '我在 screeps.com 已有账号' },

        // ---------------------------------------------------------------- 邀请 / 早期预览
        { 'en-US': 'Early Preview join request', 'zh-CN': '申请参加早期预览' },
        { 'en-US': 'We gradually invite new players into the Early Preview as the capacity grows. Please fill in the following form if you want to join too.', 'zh-CN': '我们会随着容量增长逐步邀请新玩家进入早期预览。如果你想加入，请填写下面的表单。' },
        { 'en-US': 'Your name', 'zh-CN': '你的名字' },
        { 'en-US': 'Birth date:', 'zh-CN': '出生日期：' },
        { 'en-US': 'You are:', 'zh-CN': '你是：' },
        { 'en-US': 'Please explain why you would like to access the Early Preview:', 'zh-CN': '请说明你希望参加早期预览的原因：' },
        { 'en-US': 'Thank you! Your request has been submitted. We will contact you when we have more capacity available.', 'zh-CN': '谢谢！你的申请已提交，等有更多容量时我们会联系你。' },
        { 'en-US': 'Your request has been successfully submitted.', 'zh-CN': '你的申请已提交成功。' },
        { 'en-US': 'Before submitting the form below, please note the following:', 'zh-CN': '提交下面的表单前，请注意：' },

        // ---------------------------------------------------------------- 消息
        { 'en-US': 'No messages here yet.', 'zh-CN': '这里还没有消息。' },
        { 'en-US': 'You can send a message to another player using his profile page.', 'zh-CN': '你可以在其他玩家的资料页给他发消息。' },
        { 'en-US': 'No messages yet', 'zh-CN': '还没有消息' },
        { 'en-US': 'Markdown', 'zh-CN': 'Markdown' },
        { 'en-US': 'User not found', 'zh-CN': '未找到该用户' },
        { 'en-US': 'Hide sent', 'zh-CN': '隐藏已发送' },

        // ---------------------------------------------------------------- 资料 / 排行
        { 'en-US': 'POWER', 'zh-CN': 'POWER' },
        { 'en-US': 'Birth', 'zh-CN': '生日' },
        { 'en-US': 'Qualify', 'zh-CN': '晋级' },
        { 'en-US': 'Player', 'zh-CN': '玩家' },
        { 'en-US': 'Expansion Rank', 'zh-CN': '扩张排名' },
        { 'en-US': 'YOUR RANK', 'zh-CN': '你的排名' },
        { 'en-US': 'Search by name', 'zh-CN': '按名称搜索' },
        { 'en-US': 'Rank', 'zh-CN': '排名' }
    ]
}

export default content
