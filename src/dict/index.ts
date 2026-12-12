import pages from '../pages'
import common from './common'
import lobby from './lobby'
import roomExtra from './room-extra'
import marketExtra from './market-extra'
import accountExtra from './account-extra'
import resources from './resources'
import inventoryExtra from './inventory-extra'
import borrowed from './borrowed'

/**
 * 全部页面词典。
 *
 * 词典分两类：
 * - 全局词典（hashs 含 `#!/`）对所有页面生效，适合按钮、通用名词
 * - 页面词典（hashs 是具体路由前缀）只在对应页面生效，适合有歧义或只在局部出现的文案
 *
 * 页面词典晚于全局词典入表，所以同一条英文以页面词典为准。
 */
export default [...pages, common, lobby, roomExtra, marketExtra, accountExtra, resources, inventoryExtra, borrowed]
