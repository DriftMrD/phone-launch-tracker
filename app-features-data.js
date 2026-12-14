/**
 * 系统应用功能清单 · 手填情报
 * 一条 = 某系统应用上的一个功能点，挂到搭载该系统的手机上。
 * 发布会 / 系统更新 / 海外反馈 都只是来源，不是两套页面。
 *
 * 改这里，再跑 `node gen-features.js`。不要手改 app-features.html。
 */
module.exports = {

PHONES: [
  { id: 'iphone18',         name: 'iPhone 18',        brand: 'apple',   os: 'iOS 27' },
  { id: 'iphoneduo',        name: 'iPhone Duo',       brand: 'apple',   os: 'iOS 27.1' },
  { id: 'samsungs26',       name: 'Galaxy S26',       brand: 'samsung', os: 'One UI 9' },
  { id: 'samsungzfold8',    name: 'Z Fold 8',         brand: 'samsung', os: 'One UI 9' },
  { id: 'huaweimatext2',    name: 'Mate XT 2',        brand: 'huawei',  os: 'HarmonyOS 7' },
  { id: 'huaweinova16',     name: 'nova 16',          brand: 'huawei',  os: 'HarmonyOS 7' },
  { id: 'huaweinova16se',   name: 'nova 16 SE',       brand: 'huawei',  os: 'HarmonyOS 7' },
  { id: 'mi17max',          name: '小米 17 Max',      brand: 'xiaomi',  os: 'HyperOS 3/4' },
  { id: 'mi17t',            name: '小米 17T',         brand: 'xiaomi',  os: 'HyperOS 3/4' },
  { id: 'xiaomi18fold',     name: '小米 18 Fold',     brand: 'xiaomi',  os: 'HyperOS 3/4' },
  { id: 'redmik100pro',     name: 'K100 Pro',         brand: 'redmi',   os: 'HyperOS 3/4' },
  { id: 'honor600',         name: '荣耀 600',         brand: 'honor',   os: 'MagicOS 10/11' },
  { id: 'honorx80promax',   name: 'X80 Pro Max',      brand: 'honor',   os: 'MagicOS 10' },
  { id: 'magicvflip3',      name: 'Magic V Flip3',    brand: 'honor',   os: 'MagicOS 10' },
  { id: 'honorrobotphone',  name: 'Robot Phone',      brand: 'honor',   os: 'Agentic OS' },
  { id: 'opporeno16',       name: 'Reno16',           brand: 'oppo',    os: 'ColorOS 16' },
  { id: 'oppoa7promax',     name: 'A7 Pro Max',       brand: 'oppo',    os: 'ColorOS 16' },
  { id: 'vivoxfold6',       name: 'X Fold6',          brand: 'vivo',    os: 'OriginOS 6' },
  { id: 'vivs60',           name: 'vivo S60',         brand: 'vivo',    os: 'OriginOS 6' },
  { id: 'vivox500',         name: 'vivo X500',        brand: 'vivo',    os: 'OriginOS 7' },
  { id: 'iqoo15t',          name: 'iQOO 15T',         brand: 'iqoo',    os: 'OriginOS 6' },
  { id: 'iqooneo11',        name: 'Neo11 至尊版',     brand: 'iqoo',    os: 'OriginOS 6' },
  { id: 'googlepixel11',    name: 'Pixel 11',         brand: 'google',  os: 'Android 17' },
  { id: 'oppofindx10',      name: 'Find X10',         brand: 'oppo',    os: 'ColorOS 17' },
  { id: 'mi18pro',          name: '小米 18 Pro',      brand: 'xiaomi',  os: 'HyperOS 3/4' },
  { id: 'honormagic9',      name: 'Magic9',           brand: 'honor',   os: 'MagicOS 11' },
  { id: 'huaweimate90',     name: 'Mate 90',          brand: 'huawei',  os: 'HarmonyOS 7' },
  { id: 'iqooneo12',        name: 'iQOO Neo 12',      brand: 'iqoo',    os: 'OriginOS 7' },
  { id: 'samsungw27',       name: '三星 W27',          brand: 'samsung', os: 'One UI 9' },
  { id: 'huawei-1111',      name: '华为双十一焕新',    brand: 'huawei',  os: 'HarmonyOS 7' },
  { id: 'opporeno17',       name: 'Reno17',            brand: 'oppo',    os: 'ColorOS 17' },
  { id: 'mi18proglobal',    name: '小米 18 Pro 全球版', brand: 'xiaomi',  os: 'HyperOS 4' },
  { id: 'honor700',         name: '荣耀 700',          brand: 'honor',   os: 'MagicOS 11' },
  { id: 'huaweimatex8',     name: 'Mate X8',           brand: 'huawei',  os: 'HarmonyOS 7' },
  { id: 'vivox500india',    name: 'vivo X500 印度版',  brand: 'vivo',    os: 'OriginOS 7' },
  { id: 'mi18',             name: '小米 18',           brand: 'xiaomi',  os: 'HyperOS 4' },
  { id: 'pura-x-max-global', name: 'Pura X Max 全球版', brand: 'huawei', os: 'EMUI 16' },
  { id: 'iqoo16-malaysia',  name: 'iQOO 16 马来西亚', brand: 'iqoo',    os: 'OriginOS 7' }
],

BRAND: {
  apple:   { label: '苹果',   color: '#1d1d1f' },
  huawei:  { label: '华为',   color: '#c4161c' },
  xiaomi:  { label: '小米',   color: '#ff6900' },
  redmi:   { label: 'Redmi',  color: '#ff5722' },
  honor:   { label: '荣耀',   color: '#1a6fe8' },
  oppo:    { label: 'OPPO',   color: '#1a9c2d' },
  vivo:    { label: 'vivo',   color: '#415fff' },
  iqoo:    { label: 'iQOO',   color: '#00b8c9' },
  samsung: { label: '三星',   color: '#1428a0' },
  google:  { label: 'Google', color: '#4285f4' }
},

PRODUCTS: [
  { id: 'recorder',  name: '录音机',   color: '#e11d48' },
  { id: 'files',     name: '文件管理', color: '#d97706' },
  { id: 'player',    name: '播放器',   color: '#7c3aed' },
  { id: 'notes',     name: '记事本',   color: '#16a34a' },
  { id: 'calendar',  name: '日历',     color: '#2563eb' },
  { id: 'clock',     name: '时钟',     color: '#0891b2' },
  { id: 'calc',      name: '计算器',   color: '#64748b' },
  { id: 'scan',      name: '扫一扫',   color: '#0d9488' },
  { id: 'theme',     name: '主题商城', color: '#db2777' },
  { id: 'labs',      name: '玩机',     color: '#dc2626' },
  { id: 'clone',     name: '换机',     color: '#9333ea' },
  { id: 'browser',   name: '浏览器',   color: '#0284c7' },
  { id: 'gallery',   name: '相册',     color: '#ea580c' },
  { id: 'assistant', name: '语音助手', color: '#4f46e5' },
  { id: 'passwords', name: '密码管理', color: '#0f766e' }
],

FEATURES: [

/* ========== 录音机 ========== */
{
  name: '会议场景识别 + 结构化大纲',
  product: 'recorder',
  brands: ['xiaomi', 'redmi'],
  desc: 'HyperOS 4 录音机可识别会议场景，提炼要点并自动生成可跳转时间轴的大纲；支持跳过静音、手动标记总结，总结后可唤起超级小爱针对录音问答。',
  note: 'tOS 录音机缺的不是转写，是「录完就能问」的闭环。大纲 + 时间轴跳转 + 助手问答应做成同一条产品路径，而不是三个入口。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-hyperos3.html', url: 'https://hyperos.mi.com/' }
},
{
  name: '长录音转写稳定性修复',
  product: 'recorder',
  brands: ['xiaomi', 'redmi'],
  desc: 'HyperOS 3 八月更新修复长时间录音偶发失败、重复记录；断点续录更可靠。会议场景能力要到 HyperOS 4 才完整。',
  note: '长录音失败是文管/录音机共同的口碑雷区。tOS 应把「连续录 2 小时不丢」当成基础质量门槛，再谈 AI 摘要。',
  source: { kind: 'update', label: '系统更新 · HyperOS 3', href: 'updates/xiaomi-hyperos3.html', url: 'https://zh-cn.xiaomi-miui.gr/hyperos-4-full-changelog-new-features/' }
},
{
  name: 'AI 录音：实时转写 + 说话人 + 摘要模板',
  product: 'recorder',
  brands: ['oppo'],
  desc: 'ColorOS 16 录音支持实时转写、说话人识别、人声增强，结束自动生成标题/标签/章节，并提供会议/访谈/讲座摘要模板，可导出全文或摘要。部分机型无实时分角色。',
  note: '模板化摘要比「三要点」更接近办公场景。tOS 可跟：会议/访谈/课堂三套模板 + 导出 TXT/DOC，分角色能力不要做成旗舰专属。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/version/coloros16/' }
},
{
  name: '录音高亮关键段 + 说话人观点',
  product: 'recorder',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 已官宣：录音机可高亮关键段落和说话人观点，长录音更好回看。当前出厂机仍是 OriginOS 6，该能力属下一代。',
  note: '「高亮关键段」比整篇转写更适合回听。tOS 可先行做时间轴标记 + 观点抽取，不必等整系统 Agent 化。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7（已官宣）', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: '端侧录音 → 会议纪要',
  product: 'recorder',
  brands: ['honor'],
  desc: 'MagicOS 11 端侧 AI：录音直接生成会议纪要，数据不上云。与 YOYO 长视频解析同一套「本地理解」叙事。',
  note: '端侧纪要是隐私卖点。tOS 海外机更该强调 on-device：转写/纪要默认不出网，云端当增强而不是前提。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.fonearena.com/blog/492627/honor-introduces-magicos-11-features.html' }
},
{
  name: '说话人区分强、转写质量差',
  product: 'recorder',
  brands: ['samsung'],
  desc: 'Galaxy 录音机说话人 Speaker 1/2/3 社区公认强项，金额能标 "$"；但多口音转写几乎不可用，S24 Ultra 曾卡在 29%，转录文本不能复制，摘要只有 3 条。',
  note: '反面教材：说话人做好了，正文不能复制、摘要过短，办公场景直接废。tOS 底线应是「可复制全文 + 可改说话人 + 口音不过度承诺」。',
  source: { kind: 'update', label: '系统更新 · One UI 8.5', href: 'updates/samsung-voice-recorder.html', url: 'https://www.tomsguide.com/phones/i-tested-the-ai-transcription-tools-for-iphone-vs-samsung-galaxy-vs-google-pixel-heres-the-winner' }
},
{
  name: 'Recorder + Gemini 综合冠军',
  product: 'recorder',
  brands: ['google'],
  desc: 'Tom’s Guide 横向对比：Pixel 录音机在通话/邮件/网页/笔记摘要 6 项里赢 4 项；点 Gemini 即得摘要，比 iPhone「先分享到备忘录」更短。短板是幻影说话人。',
  note: '摘要入口必须在录音机内，不能跳 App。tOS 应对齐 Pixel：录完一键摘要，说话人错误可手改，避免三星那种「分人很准、正文不能用」。',
  source: { kind: 'update', label: '系统更新 · Pixel Recorder', href: 'updates/google-recorder.html', url: 'https://www.tomsguide.com/phones/i-tested-the-ai-transcription-tools-for-iphone-vs-samsung-galaxy-vs-google-pixel-heres-the-winner' }
},
{
  name: '备忘录自然语言建提醒 / 录音进笔记才能摘要',
  product: 'recorder',
  brands: ['apple'],
  desc: 'iOS 录音本身转写整洁，但摘要要分享到备忘录；iOS 27 Beta 3 起备忘录支持「今晚 6 点接爸爸」这类自然语言抽时间。录音机仍不是主入口。',
  note: '苹果把纪要能力放在 Notes 而不是 Recorder。tOS 不要学这个跳转；录音机应是第一现场，笔记只做归档。',
  source: { kind: 'update', label: '系统更新 · iOS 27', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/2026/09/14/50-new-things-iphone-can-do-ios-27/' }
},

/* ========== 文件管理 ========== */
{
  name: '回收站 + 超级岛显示文档处理进度',
  product: 'files',
  brands: ['xiaomi', 'redmi'],
  desc: 'HyperOS 4 文件管理新增最近删除回收站；超级岛可实时显示超级文档处理进度。并修复云盘缩略图、macOS 压缩包显示异常。',
  note: '回收站是文管基础能力，国内竞品已补齐。tOS 文管应把「删除可回」做成默认，压缩包/云盘缩略图当月活质量指标，不要等用户投诉。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-hyperos3.html', url: 'https://zh-cn.xiaomi-miui.gr/hyperos-4-full-changelog-new-features/' }
},
{
  name: 'AI 意图搜索：模糊描述跨应用找文件',
  product: 'files',
  brands: ['oppo'],
  desc: 'ColorOS 16 可用自然语言搜文件/日程/截图，不记文件名也能定位；系统内可浏览并转换 60+ 文档格式（Keynote/PSD/CAD 等），小布可对文档生成思维导图。',
  note: '文管的下一代入口是「描述」不是路径。tOS 应让搜索听得懂「上周客户那份报价 PDF」，并覆盖办公格式预览，减少跳 WPS。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/article/A00000087/' }
},
{
  name: 'AI 文件管家：按主题归类 + 输入法找文件',
  product: 'files',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 已官宣（9/16 开发者大会）：AI 文件管家按主题归类相关文件，并可向小 V 问文件内容；输入法在聊天时能推荐本机文档/日程/联系人。现款 X Fold6 / S60 / iQOO 15T / Neo11 出厂仍是 OriginOS 6，该能力随 OriginOS 7 升级，不是已装功能。',
  note: '文件被输入法「带出来」比在文管里翻更快。tOS 可做：聊天/笔记输入时推荐最近相关文档，文管自己负责主题聚类。不要把下一代系统海报写成现款卖点。',
  source: { kind: 'update', label: '媒体转述 · OriginOS 7 官宣', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: 'My Files 底栏搜索 + AI 摘要仅旗舰',
  product: 'files',
  brands: ['samsung'],
  desc: 'One UI 8.5 把搜索栏移到底部、加 Storage Share 跨设备看平板/PC 文件。AI 文件摘要却只给 S26：S25 / Z Fold 7 同系统无开关，社区认为分层不公。',
  note: 'UI 重构方向对（单手搜索），但同系统砍 AI 会伤口碑。tOS 文管 AI 摘要应按存储/权限能力分级，不要按销售机型卡死。',
  source: { kind: 'update', label: '系统更新 · One UI 8.5', href: 'updates/samsung-my-files.html', url: 'https://sammyguru.com/exclusive-samsung-my-files-app-one-ui-8-5/' }
},
{
  name: 'Storage Space 2.0 无损压缩腾空间',
  product: 'files',
  brands: ['honor'],
  desc: 'MagicOS 11 存储空间 2.0：无损压缩 + 清冗余，官方称最多腾出约 60GB。与换机演示里「迁完多出 10GB」是同一套空间叙事。',
  note: '海外用户对「系统吃存储」极敏感。tOS 文管应有可见的压缩/清理账单：压缩了什么、能还原、不误伤 WhatsApp 媒体。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.fonearena.com/blog/492627/honor-introduces-magicos-11-features.html' }
},
{
  name: '分布式文件管理 + 超空间存储',
  product: 'files',
  brands: ['huawei'],
  desc: 'HarmonyOS 7 强化超级终端与分布式文件：跨设备拖文件更稳。超空间存储给 256GB 机型多出约 22GB 可用空间，被报告称为变相延长换机周期。',
  note: '「同等容量更好用」是文管可量化的卖点。tOS 应对 128/256GB 机给出清理+压缩的可见收益，而不是只在旗舰上讲云盘。',
  source: { kind: 'launch', label: '发布会 · Mate XT 2 / nova 16 SE', href: 'reports/huaweimatext2.html', url: 'https://www.ithome.com/1/004/718.htm' }
},
{
  name: '原子工作台：文档与文件跨窗拖放',
  product: 'files',
  brands: ['vivo'],
  phones: ['vivoxfold6'],
  desc: 'X Fold6 原子工作台支持四窗口，文档/浏览器/微信/邮件同屏，文件可在应用间拖放，全局任务栏接近桌面效率。OriginOS 7 计划把原子工作台下放到直板机。',
  note: '折叠屏文管的关键是拖放，不是多一个文件夹页。tOS 大屏/折叠应优先做跨窗拖文件 + 任务组，直板机用分屏兜住高频场景。',
  source: { kind: 'launch', label: '发布会 · X Fold6', href: 'reports/vivoxfold6.html' }
},

/* ========== 播放器 ========== */
{
  name: '锁屏媒体播放器：圆形按钮 + 实时波形',
  product: 'player',
  brands: ['samsung'],
  desc: 'One UI 9 锁屏播放器改为圆形按钮、实时波形，色温跟专辑封面走。被放进稳定版主功能，而不是主题商店插件。',
  note: '播放器差异化在锁屏/岛区，不在本地解码列表。tOS 播放器应把锁屏卡片 + 流体云歌词当成主表面，而不是再做一套独立皮肤页。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},
{
  name: '锁屏岛全屏歌词（含酷狗概念版）',
  product: 'player',
  brands: ['oppo'],
  desc: 'ColorOS 16 八月体验：锁屏岛全屏歌词新增酷狗概念版，抬眼即见。和系统流体云是同一套「正在播放」表面。',
  note: '歌词岛要能接头部音乐 App，不能只服务自有播放器。tOS 应先打通 Spotify / YouTube Music / 本地播放器三套媒体会话。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.ithome.com/0/990/542.htm' }
},
{
  name: 'AirPods 自适应模式强度滑块 + 自定义 EQ',
  product: 'player',
  brands: ['apple'],
  desc: 'iOS 27 控制中心可调 AirPods 通透/降噪平衡；发布会还提到自定义 EQ。播放体验绑在耳机系统设置，不在独立播放器 App。',
  note: '苹果把「听感」放在系统音频层。tOS 若做播放器，EQ/空间音频应进系统声音，而不是锁死在自有 App 里。',
  source: { kind: 'launch', label: '发布会 · iPhone 18 / iOS 27', href: 'reports/iphone18.html', url: 'https://www.apple.com/os/ios/' }
},
{
  name: '4K Live 动态照片当媒体资产',
  product: 'player',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 6.0 16.0.14.2 相机可录 4K Live 动态影像。播放/相册侧要能保留动态效果，否则只是相机卖点、播放器接不住。',
  note: 'Live 图是相机和播放器的交接件。tOS 播放器/相册必须声明：动态照片能原样播、能导出静帧，避免「拍得到、看丢失」。',
  source: { kind: 'update', label: '系统更新 · OriginOS 6', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},

/* ========== 记事本 ========== */
{
  name: 'Writing Tools：全系统校对 / 重写 / 四种摘要',
  product: 'notes',
  brands: ['apple'],
  desc: '任意输入框可触发校对、重写、摘要（标准/要点/列表/表格）。PCMag 称「如宣传可用」，但 iPhone 上要点太多次；Compose 还要登录 ChatGPT。',
  note: '笔记 AI 应是系统输入层，不是笔记 App 私有。tOS 记事本先做「圈选即改写/摘要」，触控路径压到两步以内，生成不要绑第三方账号。',
  source: { kind: 'update', label: '系统更新 · iOS 26/27', href: 'updates/apple-writing-tools.html', url: 'https://www.apple.com/apple-intelligence/' }
},
{
  name: 'Samsung Notes 胶带笔 + Gemini Notebook',
  product: 'notes',
  brands: ['samsung'],
  desc: 'One UI 9：Notes 可用胶带遮敏感信息再分享；Gemini Notebook 能吃 PDF/录音/截图，吐摘要、AI 视频、演示稿、播客、测验。',
  note: '胶带是分享场景的小而美；Notebook 是重入口。tOS 记事本可先做「分享前遮挡」+「录音/PDF 进同一条笔记」，不必一上来生成播客。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},
{
  name: 'AI 闪记 / Mind Space：三指上滑即归档',
  product: 'notes',
  brands: ['oppo'],
  desc: '三指上滑或 Snap Key 把屏幕文字/图/录音丢进小布记忆，自动分类、合集摘要，长视频也能出章节。八月更新便签可换字体皮肤，笔记图片可直接涂鸦。',
  note: '这是目前安卓里最完整的「看见即记下」。tOS 记事本应有系统手势闪记，落到本地笔记而不是新壳 App；视频摘要和涂鸦是下一步，不是第一步。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/article/A00000103/' }
},
{
  name: '笔记 AI 语义搜索 + 长视频变笔记',
  product: 'notes',
  brands: ['honor'],
  desc: 'MagicOS 10 八月版：笔记支持 AI 语义搜索；YOYO 记忆可对抖音/B 站/小红书/本地视频三指下滑出摘要，视频教程直接变笔记。',
  note: '语义搜比文件夹更重要。tOS 记事本优先「用一句话找到三个月前那条」，视频转笔记可复用录音纪要模型，不必单独堆产品。',
  source: { kind: 'update', label: '系统更新 · MagicOS 10/11', href: 'updates/honor-yoyo.html', url: 'https://www.fonearena.com/blog/492627/honor-introduces-magicos-11-features.html' }
},
{
  name: 'HyperOS AI Note + 笔记应用改造',
  product: 'notes',
  brands: ['xiaomi', 'redmi'],
  desc: 'HyperOS 3 主打 AI 搜索/笔记/描述；HyperOS 4 继续改笔记应用（官方称 AI 升级，部分机型、部分地区）。和超级小爱圈屏共用理解能力。',
  note: '小米笔记的风险是能力写在系统海报里、App 里感知弱。tOS 每上一个 AI 能力都要在记事本里有明确按钮和失败态，不能只在助手里。',
  source: { kind: 'update', label: '系统更新 · HyperOS 3/4', href: 'updates/xiaomi-hyperos3.html', url: 'https://nokiamob.net/2025/09/24/hyperos-3-global-released-new-ui-ai-tools-and-cross-device-features/' }
},
{
  name: '原子笔记可授权给第三方 AI',
  product: 'notes',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7：Atomic Notes 可在用户授权下对接第三方 AI。当前 OriginOS 6 已有小 V 记忆 2.0：收藏自动打标签、按主题归档。',
  note: '开放笔记给第三方模型是双刃剑。tOS 可做「导出/授权」开关，默认端侧；主题自动归档值得跟，比再做一个云笔记账号体系更值。',
  source: { kind: 'update', label: '系统更新 · OriginOS 6/7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},

/* ========== 日历 ========== */
{
  name: '截图一键 Add to Calendar',
  product: 'calendar',
  brands: ['apple'],
  desc: '截到活动海报 → 系统按钮一键抽时间/地点生成日程，可预览编辑。9to5Mac 称这是默认日历的差异化；缩略图模式看不到按钮，第三方账号可能冲突。',
  note: '海报/聊天截图建日程是高频刚需。tOS 日历应在截图页和分享菜单都露出「加日程」，不要只藏在全屏截图。',
  source: { kind: 'update', label: '系统更新 · iOS 26', href: 'updates/apple-calendar.html', url: 'https://9to5mac.com/2026/03/05/ios-26-gives-apples-calendar-app-a-convenient-new-advantage/' }
},
{
  name: 'Now Nudge：聊天里建议加日程并开多窗日历',
  product: 'calendar',
  brands: ['samsung'],
  desc: 'One UI 9 在聊天中主动建议添加日历事件，并可打开多窗口 Calendar。S25 曾缺这一项，S26 / Z Fold 8 作为完整 One UI 9 能力出现。',
  note: '日历要能从即时通讯「长出来」。tOS 应做 WhatsApp/Telegram/短信里的日程探测，而不是等用户打开日历 App。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},
{
  name: 'YOYO Schedule：短信/订单/通话自动变待办',
  product: 'calendar',
  brands: ['honor'],
  desc: 'MagicOS 11：YOYO 识别取件码、票务、就医预约、聊天信息，自动生成日历待办；也可从一句话、一张图、一通来电抽日程。',
  note: '取件码/预约是日历的新供给，不只是会议。tOS 日历应接短信/邮件/通知里的时间实体，先做可撤销的建议卡片，避免乱建日程。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.readaitime.com/news/2026-09-15/20a9x1ak' }
},
{
  name: 'AI 日历按截止日与习惯排任务',
  product: 'calendar',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 官宣 AI Calendar 能按截止日期、时长、偏好和习惯组织任务。属下一代系统，现款出厂 OriginOS 6 未带。',
  note: '从「记时间」变成「排任务」会和待办抢位置。tOS 更稳的是日历管事件、任务管待办，两者可互推，不要合成一个含糊的 AI 盒子。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7（已官宣）', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: 'Siri 个人语境读日历',
  product: 'calendar',
  brands: ['apple'],
  desc: 'WWDC / iOS 27：Siri 结合邮件、日历、照片、消息理解意图，可把对话里的安排落到日程；跨 iPhone/iPad/Mac 对话续接。大陆与欧盟暂不上 Siri AI。',
  note: '助手读写日历必须是系统能力。tOS 要把日历做成公共服务：助手、截图、短信都能写，用户在日历里能看到来源和撤销。',
  source: { kind: 'launch', label: '发布会 · WWDC / iPhone 18', href: 'reports/wwdc2026.html', url: 'https://developer.apple.com/wwdc26/' }
},

/* ========== 时钟 ========== */
{
  name: '锁屏横竖屏时钟异常（已修一轮）',
  product: 'clock',
  brands: ['samsung'],
  desc: 'One UI 9 Beta 4 专门修了锁屏横竖屏时钟显示异常，和实时通知计时器截断一起进稳定版前的修复包。说明时钟仍是锁屏事故高发区。',
  note: '时钟产品的口碑在锁屏，不在闹钟列表。tOS 时钟要覆盖折叠/横屏/AOD 三种表面，发版前当回归用例，而不是主题附赠。',
  source: { kind: 'update', label: '系统更新 · One UI 9 Beta', href: 'updates/samsung-oneui9-beta.html' }
},
{
  name: '超级岛 / 灵动胶囊当「下一件事」表面',
  product: 'clock',
  brands: ['xiaomi', 'redmi', 'honor'],
  desc: '小米超级岛、荣耀灵动胶囊把倒计时、取餐、出行状态顶到锁屏/状态栏。它们在抢时钟的「下一事件」位置，而不只是通知。',
  note: '时钟要主动占领岛区：下一个闹钟、倒计时、世界时钟应能进流体云。否则这个表面会被助手和外卖码吃掉。',
  source: { kind: 'update', label: '系统更新 · HyperOS / MagicOS', href: 'updates/xiaomi-hyperos3.html', url: 'https://nokiamob.net/2025/09/24/hyperos-3-global-released-new-ui-ai-tools-and-cross-device-features/' }
},
{
  name: '智能到站提醒：震动 + 弹窗 + 蓝牙播报',
  product: 'clock',
  brands: ['oppo'],
  desc: 'ColorOS 16 八月：到站提醒扩至广州/深圳/福州，临近到站震动+弹窗+蓝牙语音。本质是基于位置的闹钟。',
  note: '位置闹钟是时钟的增量，不是地图的边角。tOS 时钟可做「到站/到地点提醒」，和闹钟共用铃声与勿扰规则。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.ithome.com/0/990/542.htm' }
},

/* ========== 计算器 ========== */
{
  name: 'Math Notes：手写即算，iPad 可 3D 作图',
  product: 'calc',
  brands: ['apple'],
  desc: '手写表达式实时出结果，变量/函数/日常计算都能用；iPadOS 26 加 3D 可旋转图表。手机上基础计算器仍偏弱，复杂运算要靠笔记。',
  note: '计算器的升级路径是「写下来就算」，不是多几个科学键。tOS 可让计算器和记事本共用一张草稿纸，手机先保证手写/键盘双输入。',
  source: { kind: 'update', label: '系统更新 · iOS/iPadOS 26', href: 'updates/apple-math-notes.html', url: 'https://www.igeeksblog.com/how-to-use-math-notes-on-ipad-iphone/' }
},
{
  name: '小艺深度解题',
  product: 'calc',
  brands: ['huawei'],
  desc: 'nova 16 SE 等机：NPU 算力提升后小艺支持深度解题、智能问答。解题入口在助手，不在计算器 App。',
  note: '拍题/解题不要只活在助手。tOS 计算器应能接收拍照算式，结果可回写笔记，避免用户找不到入口。',
  source: { kind: 'launch', label: '发布会 · nova 16 SE', href: 'reports/huaweinova16se.html', url: 'http://enet.com.cn/article/2026/0907/A202609071277131.html' }
},
{
  name: '桌面汇率换算卡片',
  product: 'calc',
  brands: ['oppo'],
  desc: 'ColorOS 16 八月生活卡片：2×2 / 4×2 汇率换算。把计算器最海外的场景直接放到桌面。',
  note: '汇率/单位换算是海外刚需。tOS 计算器应默认带汇率小组件，数据源可离线缓存，不要藏在科学计算器第二页。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.ithome.com/0/990/542.htm' }
},

/* ========== 扫一扫 ========== */
{
  name: 'Wallet 扫 QR 生成数字通行证',
  product: 'scan',
  brands: ['apple'],
  desc: 'iOS 27 Beta 3：Wallet 扫描 QR 可生成会员卡/活动票/积分卡。扫一扫能力进了钱包，而不是独立扫码 App。',
  note: '扫码结果要有落点：日历、钱包、浏览器、支付。tOS 扫一扫应做成系统服务，识别后按类型分发，而不是只打开一个相机框。',
  source: { kind: 'update', label: '系统更新 · iOS 27', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/2026/09/14/50-new-things-iphone-can-do-ios-27/' }
},
{
  name: '三折叠外屏直接扫码',
  product: 'scan',
  brands: ['huawei'],
  phones: ['huaweimatext2'],
  desc: 'Mate XT 2 外屏可在折叠态完成扫码、回消息，不必展开。被报告称为三折叠日常可用性的关键补强。',
  note: '折叠机扫一扫的第一场景是外屏支付/入场。tOS 外屏必须预置扫码，延迟和手电筒策略按单手设计。',
  source: { kind: 'launch', label: '发布会 · Mate XT 2', href: 'reports/huaweimatext2.html', url: 'https://consumer.huawei.com/cn/phones/mate-xt-2-ultimate-design/' }
},
{
  name: '小折叠外屏快速扫码',
  product: 'scan',
  brands: ['honor'],
  phones: ['magicvflip3'],
  desc: 'Magic V Flip3 外屏可独立跑社交/办公 App，配合灵动胶囊完成回消息、看日程、快速扫码，不展开也能过高频操作。',
  note: '与华为同一课：外屏扫码是折叠体验清单里的必选项，不是演示。tOS 小折叠要保证扫码全屏、亮度拉满、识别区不被胶囊挡住。',
  source: { kind: 'launch', label: '发布会 · Magic V Flip3', href: 'reports/magicvflip3.html' }
},
{
  name: '闪记扫描点餐码 / 超级岛展示取餐码',
  product: 'scan',
  brands: ['oppo', 'xiaomi', 'redmi'],
  desc: 'ColorOS 闪记可扫描点餐码并记账单；HyperOS 超级岛已接麦当劳取餐码，锁屏一键出示。扫码从「打开相机」变成「码自己冒出来」。',
  note: '取餐码/点餐码是扫一扫的日常形态。tOS 应让短信/通知里的码进岛区或钱包，扫一扫负责现场码，两头都要有。',
  source: { kind: 'update', label: '系统更新 · ColorOS / HyperOS', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/version/coloros16/' }
},

/* ========== 主题商城 ========== */
{
  name: 'Galaxy Themes 弹窗广告 + 更新坟场',
  product: 'theme',
  brands: ['samsung'],
  desc: '媒体 2025-10 起集中批评：打开即弹 gacha 广告、自动更新不如 Play、新主题零评分且像 AI 生成。Good Lock 反而成了真正的个性化入口。',
  note: '主题商店若靠弹窗活，产品就死了。tOS 主题商城应零广告、更新走系统更新、和锁屏/图标包同一质量门槛，不要做成第二应用商店。',
  source: { kind: 'update', label: '系统更新 · Galaxy Themes', href: 'updates/samsung-galaxy-themes.html', url: 'https://ccstartup.com/blog/2025/10/20/its-time-for-samsung-to-ditch-the-galaxy-store/' }
},
{
  name: '液态玻璃 / 柔光玻璃成为系统皮肤',
  product: 'theme',
  brands: ['apple', 'xiaomi', 'redmi', 'honor'],
  desc: 'iOS 27 Liquid Glass、HyperOS 4 柔光玻璃、MagicOS 11 动态液态玻璃都把「主题」上收到系统视觉层。可调的是材质和锁屏，不是一套第三方主题包。',
  note: '2026 主题竞争从商店皮肤变成系统材质。tOS 主题商城应卖图标/壁纸/锁屏组合，并跟系统玻璃材质兼容，避免一换主题就打碎液态玻璃。',
  source: { kind: 'update', label: '系统更新 · iOS 27 / HyperOS 4 / MagicOS 11', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/roundup/ios-27/' }
},
{
  name: '便签换字体皮肤；相册浅色编辑',
  product: 'theme',
  brands: ['oppo'],
  desc: 'ColorOS 16 八月：便签可换字体和皮肤；相册编辑支持深/浅/跟随系统。个性化下放到具体 App，而不是只在主题商店换整包。',
  note: '单 App 皮肤比整机主题更安全。tOS 可先给笔记/时钟/计算器提供官方字体与对比度选项，再考虑整包主题。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/article/A00000108/' }
},

/* ========== 玩机 ========== */
{
  name: 'Game Booster 内嵌叠加层 + Good Lock',
  product: 'labs',
  brands: ['samsung'],
  desc: 'One UI 9 游戏中可调分辨率和性能模式，不必退出。Good Lock 承担图标/多锁屏等深度玩机；Dual Recording 被挪到 Good Lock 且未充分告知，引发抱怨。',
  note: '玩机工具可以深，但不能把常用相机能力藏进去还不通知。tOS 实验室功能要可发现、可回退，游戏工具条保持前台可及。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},
{
  name: '应用五分身（含串号争议）',
  product: 'labs',
  brands: ['oppo'],
  desc: 'ColorOS 16 从双开升到 5 个分身，面向游戏/小微商户。用户反馈小红书分身账号会串号，「数据完全隔离」未达预期。',
  note: '分身是玩机高频，隔离失败就是事故。tOS 多开必须账号/存储/通知三隔离，并在设置里显示每个分身占用的空间。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/version/coloros16/' }
},
{
  name: '原子工作台下放直板机 + 五应用任务组',
  product: 'labs',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7：原子工作台计划下放直板，首帧可打断，五应用任务组可打包流转。现款折叠 X Fold6 已先享四窗口。',
  note: '玩机里最有生产力的是任务组，不是彩蛋。tOS 可做「一组 App 一键恢复」给海外商务机，比再堆动画更值。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: 'YOYO GUI Agent：看懂屏幕自己点',
  product: 'labs',
  brands: ['honor'],
  desc: 'MagicOS 11 用纯视觉 GUI Agent 模拟点击滑动，无需 App 适配 API；演示 14 步出差（日历→12306→美团→同步日程）。准确率待长期验证。',
  note: '这是玩机天花板，也是风险天花板。tOS 若做 Agent 点选，必须逐步确认、可录制回放、敏感页（支付/权限）拦截，不能静默连点。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.digitaling.com/articles/1583070.html' }
},
{
  name: 'YOYO Pro：百轮自动执行（Robot Phone）',
  product: 'labs',
  brands: ['honor'],
  phones: ['honorrobotphone'],
  desc: 'Robot Phone 首发 YOYO Pro，长指令、百轮以上自动执行，再加机械云台具身交互。软件玩机和硬件云台绑在一起卖。',
  note: '长任务执行是助手，也是玩机。tOS 可先在实验室开关里提供「多步脚本」，默认关闭，成功标准是可中断、可审计。',
  source: { kind: 'launch', label: '发布会 · Robot Phone', href: 'reports/honorrobotphone.html' }
},

/* ========== 换机 ========== */
{
  name: 'Phone Clone：44GB / 57 分钟并省出空间',
  product: 'clone',
  brands: ['honor'],
  desc: 'MagicOS 11 演示：迁移 44GB 用时 57 分 23 秒，成功 12 项、失败 1、不支持 0，并立刻多出约 10–14GB。升级压缩还可再腾约 50GB。',
  note: '换机的考核是时长、成功率、迁完容量。tOS 换机应公开这三项，并支持从 iPhone / 三星 / 小米互迁，失败项可重试而不是整单作废。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.fonearena.com/blog/492627/honor-introduces-magicos-11-features.html' }
},
{
  name: '小米换机迁移更多设置与系统应用数据',
  product: 'clone',
  brands: ['xiaomi', 'redmi'],
  desc: 'HyperOS 4 优化小米换机：可迁移更多设置项和系统应用用户数据（需换机 App ≥ 4.5.5.9）。从「搬照片」转向「搬成一台熟手机」。',
  note: '换机成败看系统 App 数据：闹钟、笔记、录音、桌面布局。tOS 换机清单必须包含这些，并在完成后给差异报告。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-hyperos3.html', url: 'https://zh-cn.xiaomi-miui.gr/hyperos-4-full-changelog-new-features/' }
},
{
  name: '超空间存储延长换机周期',
  product: 'clone',
  brands: ['huawei'],
  desc: 'HarmonyOS 7 超空间让 256GB 大约多 22GB 可用。报告点评：这是用软件推迟换机，不是换机工具本身，但影响换机决策。',
  note: '换机产品还要回答「要不要换」。存储软件化能延缓换机。tOS 可在换机 App 里展示「清理后还能再用」对比，减少误导升级。',
  source: { kind: 'launch', label: '发布会 · Mate XT 2', href: 'reports/huaweimatext2.html', url: 'https://www.ithome.com/1/004/718.htm' }
},
{
  name: '跨品牌三系统互传文件',
  product: 'clone',
  brands: ['honor'],
  desc: 'MagicOS 11 YOYO 宣称可跨三套操作系统传文件，并改善与苹果 / OPPO / vivo / 小米的配对。换机不再只是品牌内闭环。',
  note: '海外换机大量来自 iPhone。tOS 换机第一优先级是 iOS → tOS：照片、WhatsApp、桌面、账号，文件互传只是子集。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://tbreak.com/honor-magicos-11-liquid-glass-android-17/' }
},
{
  name: 'Quick Share 与 AirDrop 双向 + NFC Tap',
  product: 'clone',
  brands: ['samsung'],
  desc: 'One UI 9 Quick Share 加 NFC Tap to Share，并声称与 AirDrop 双向兼容。偏向互传，不是完整换机（Smart Switch 仍是主工具）。',
  note: '互传和换机要分开承诺。tOS 可跟 NFC 碰一碰传文件，但换机向导仍要单独保证 App 数据，不能用互传冒充换机完成。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},

/* ========== 浏览器 ========== */
{
  name: 'Safari AI：标签按主题分组 + Notify Me',
  product: 'browser',
  brands: ['apple'],
  desc: 'iOS 27 Safari 按话题自动分组标签，Notify Me 追踪网页更新，可建自定义扩展。和 Siri 同属系统级信息入口。',
  note: '浏览器要能「替你看着页面」。tOS 浏览器可跟分组 + 页面变更通知，比再做一个信息流首页更接近系统浏览器定位。',
  source: { kind: 'update', label: '系统更新 · iOS 27', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/roundup/ios-27/' }
},
{
  name: 'Browser Ask AI（S26 有、上代同系统没有）',
  product: 'browser',
  brands: ['samsung'],
  desc: 'Samsung Internet 的 Ask AI 被列入 S26 相对 S25 的 9 项缺口之一。浏览器 AI 按机型分层，和文管摘要同一套争议。',
  note: '浏览器问 AI 不该是旗舰开关。tOS 可做页内摘要/翻译，走端侧小模型，全机型同一入口，质量可以分级。',
  source: { kind: 'update', label: '系统更新 · One UI 8.5/9', href: 'updates/samsung-my-files.html', url: 'https://techcabal.com/2026/05/15/samsung-one-ui-8-5-problems-and-fixes/' }
},
{
  name: '小布记忆同步系统浏览器与夸克收藏',
  product: 'browser',
  brands: ['oppo'],
  desc: 'ColorOS 16 八月：小布记忆同步手机浏览器 + UC/夸克/头条极速版收藏。浏览器收藏进了助手记忆，而不是只活在书签里。',
  note: '海外没有夸克这套。tOS 应同步 Chrome 书签/阅读列表到笔记或助手，避免自有浏览器成为孤岛。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/article/A00000108/' }
},
{
  name: 'Samsung Browser 31：平板 Split view + URL 跳已开标签',
  product: 'browser',
  brands: ['samsung'],
  desc: '稳定版 31.0.0.81：平板可从菜单开 Split view 左右分栏并排两页；任意机型在 URL 栏搜索已打开页面时可直达对应标签、不重新加载。相对 30.0.5.27 主线从 Smart Shopping / Manage windows 换档。',
  note: '分栏是平板浏览器的桌面化动作，手机侧真正日用的是「别再开一个重复标签」。自有浏览器可把「搜索命中已开页 → 回跳」做成默认，比再堆一个信息流首页更接近系统浏览器定位。',
  source: { kind: 'update', label: '系统更新 · Samsung Browser 31', href: 'updates/samsung-browser.html', url: 'https://samupdater.com/samsung-browser-31-update/' }
},

/* ========== 相册 ========== */
{
  name: '相册 5.0：加载重构 + AI 修图统一入口',
  product: 'gallery',
  brands: ['xiaomi', 'redmi'],
  desc: 'v5.0.7.0 重构缩略图加载，AI 扩图/消除/换天/人像收进统一栏；支持批量参数粘贴、覆盖可恢复、浅色编辑。9 月 4.3.0.20 起首页/影集可自定义布局。',
  note: '相册的产品课是「先不卡，再 AI」。tOS 相册应把修图工具收成一个入口，批量调色可复制，入门机至少共享浏览性能。',
  source: { kind: 'update', label: '系统更新 · 小米相册', href: 'updates/xiaomi-gallery.html', url: 'https://memeosupdates.com/apps/com.miui.gallery/5000700' }
},
{
  name: 'Photos Clean Up / Extend / 空间重构',
  product: 'gallery',
  brands: ['apple'],
  desc: 'iOS 27 照片消除更自然，Extend 扩图，Spatial Reframing 空间重构；另有缩放填充消黑边。Image Playground 可改写照片风格但有每日用量。',
  note: '苹果把生成式修图放进系统相册。tOS 要对齐三件事：消除、扩图、用量说明。失败要可撤销到原图。',
  source: { kind: 'update', label: '系统更新 · iOS 27', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/roundup/ios-27/' }
},
{
  name: 'Photo Assist 自然语言修图 + FanCam 追焦',
  product: 'gallery',
  brands: ['samsung'],
  desc: 'One UI 9 Gallery：用一句话改图；选视频人物可 AI 追焦重构画面（My FanCam）。和相机能力在相册侧闭环。',
  note: '「改这句话」是比滑杆更像产品的修图。tOS 相册可做自然语言微调，但必须预览对比、限步数，防止不可逆糟改。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},
{
  name: 'AI Remix 抠图贴纸 / 笔记图片涂鸦',
  product: 'gallery',
  brands: ['oppo'],
  desc: 'ColorOS 16：Smart Cutout 抽主体做贴纸/拼贴/情绪板（Reno16 首发后下放）；笔记里可直接在图片上画。相册能力溢到笔记。',
  note: '抠图贴纸是年轻市场相册差异化。tOS 可做系统级抠图服务，相册和笔记共用，避免两个 App 两套抠图。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/version/coloros16/' }
},
{
  name: '相册语义检索（端侧）',
  product: 'gallery',
  brands: ['honor'],
  desc: 'MagicOS 11 端侧 AI 支持相册语义检索，数据不上云。和录音纪要、长文档摘要并列。',
  note: '「找穿红衣服的那张」是相册搜索的及格线。tOS 相册语义搜应默认端侧，语言覆盖英语/阿语/法语再谈 Generative。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.fonearena.com/blog/492627/honor-introduces-magicos-11-features.html' }
},
{
  name: 'AI 图片消除 + 文档进相册办公',
  product: 'gallery',
  brands: ['vivo'],
  phones: ['vivoxfold6'],
  desc: 'X Fold6 蓝心大模型支持 AI 图片消除、文档摘要、会议纪要。大屏把相册和文档处理放在同一套 AI 叙事里。',
  note: '折叠屏相册要能当轻办公桌：消除路人、扫文档、摘要。tOS 大屏相册应有文档模式，而不是只做影集。',
  source: { kind: 'launch', label: '发布会 · X Fold6', href: 'reports/vivoxfold6.html' }
},

/* ========== 语音助手 ========== */
{
  name: 'Siri AI 独立 App + 屏幕感知 + 相机模式',
  product: 'assistant',
  brands: ['apple'],
  desc: '十五年最大重构：独立 Siri App 保留对话、iCloud 续接；看屏幕/照片提问；相机快门后 Siri 可见你所见。英文先发，中国大陆与欧盟暂不上线，完整能力偏新芯片。',
  note: 'tOS 要把短信、相册、日程、通话的索引做成公共服务层，助手才能办「依赖个人历史」的事。相机内挂助手是第二步，权限和区域合规要先设计。',
  source: { kind: 'launch', label: '发布会 · iPhone 18 / WWDC', href: 'reports/iphone18.html', url: 'https://www.apple.com/os/ios/' }
},
{
  name: 'Siri 应用内办事 / 跨设备续聊',
  product: 'assistant',
  brands: ['apple'],
  desc: 'Siri 可在已装第三方 App 里完成操作；对话经 iCloud 在 iPhone/iPad/Mac 间同步。发布会把生态开放和互联放在助手上，而不是开放 API 清单本身。',
  note: 'tOS 要先定三方动作接入协议，优先拉非洲/拉美头部 App。手机+平板共用一套助手上下文，应进云服务基线。',
  source: { kind: 'launch', label: '发布会 · WWDC 2026', href: 'reports/wwdc2026.html', url: 'https://developer.apple.com/wwdc26/' }
},
{
  name: 'Gemini Intelligence：40+ App 链式任务',
  product: 'assistant',
  brands: ['samsung'],
  desc: 'One UI 9 代理式 AI 可查票→比价→订票，接 40+ App；需旗舰芯片 + 12GB + Gemini Nano v3，Z Fold 8 / Ultra 首发。Now Brief 通知摘要口碑尚可。',
  note: '链式任务是助手战争的主战场。tOS 可先做 10 个高频 App 的可靠多步（出行、日历、信息），把成功率做上去再谈 40+。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://gadgets.beebom.com/guides/best-one-ui-9-features' }
},
{
  name: '超级小爱 2.0 专家模式：跨应用跨设备执行',
  product: 'assistant',
  brands: ['xiaomi', 'redmi'],
  desc: '一句话自规划调用系统应用及支付宝/高德等；任务态进超级岛。专家模式耗积分，额度用完要订阅。圈搜、电源键长按持续对话已在 HyperOS 3/4 铺开。',
  note: '助手开始走订阅制。tOS 基础圈搜/执行应免费；复杂跨端可以增值，但要在设置里写清额度，避免「系统助手突然要付费」。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-hyperos3.html', url: 'https://hyperos.mi.com/' }
},
{
  name: '小布记忆：搜索 / 问答 / 推荐闭环',
  product: 'assistant',
  brands: ['oppo'],
  desc: 'ColorOS 16 以记忆搜索、问答、推荐为矩阵，闪记内容可问、可合集。团购券临期会在建议/流体云出现。EU 版本推送曾晚数月。',
  note: '记忆型助手比聊天型更贴近系统应用。tOS 应用数据应能被助手检索（需权限），并给「为什么推这条」的解释，海外机还要按区域节奏同步。',
  source: { kind: 'update', label: '系统更新 · ColorOS 16', href: 'updates/oppo-coloros16.html', url: 'https://www.coloros.com/article/A00000103/' }
},
{
  name: 'YOYO Next：MCP + GUI Agent 接管系统',
  product: 'assistant',
  brands: ['honor'],
  desc: 'MagicOS 11 给 YOYO 系统级 MCP 权限，可接管系统与三方 App；混合端云推理，接 DeepSeek-V4。12GB 以下机型会砍跨软件 AI。',
  note: '权限过大的助手等于新的无障碍漏洞。tOS 要对助手操作做权限清单和操作日志，内存分级可以，但不能静默少功能。',
  source: { kind: 'update', label: '系统更新 · MagicOS 11', href: 'updates/honor-yoyo.html', url: 'https://www.digitaling.com/articles/1583070.html' }
},
{
  name: '小艺中枢：2100+ 系统能力的 Agent',
  product: 'assistant',
  brands: ['huawei'],
  desc: 'HDC / HarmonyOS 7：小艺从语音助手变为智能体，官方称 2100+ 系统能力、500+ Skill、2000+ 鸿蒙智能体，可跨端传文件、行程规划。开发者 Beta 已开，公开落地仍需应用适配。',
  note: '能力数量不是产品。tOS 应挑 20 个可演示的跨应用任务做验收（订票、转文件、建日程），并标明哪些地区/语言不可用。',
  source: { kind: 'launch', label: '发布会 · HDC 2026 / Mate XT 2', href: 'reports/hdc2026.html', url: 'https://www.ithome.com/0/999/277.htm' }
},
{
  name: '蓝心小 V / 小 V Pro 系统级 Agent',
  product: 'assistant',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 6 出厂即带圈搜、小 V 记忆；9/16 OriginOS 7 正式发布，小 V 升级 Pro 模式：任务自动拆解 + 跨端执行，官方称可调用 6000+ 原子能力、支持上万种任务。典型演示是把收藏的攻略、相册截图、历史笔记串成一份含交通住宿景点美食的旅行路书，遇航班变动还能动态调整。海外 Funtouch 几乎没有同级讨论和公开月更。',
  note: '国内海报和海外 Funtouch 是两套产品。tOS 对标要以海外实际预装为准；圈搜和小 V 记忆 2.0 的自动打标签更值得搬。',
  source: { kind: 'update', label: '系统更新 · OriginOS 6/7', href: 'updates/vivo-originos.html', url: 'https://www.ithome.com/1/002/974.htm' }
},
{
  name: 'Gemini 仍是 Pixel 系统入口',
  product: 'assistant',
  brands: ['google'],
  desc: 'Pixel 11 发布叙事是 AI 接管像素；录音机摘要、系统搜索即时索引都通向 Gemini。Android 17 本身很少点名独立系统 App。',
  note: '谷歌把系统应用当 Gemini 的工具。tOS 相反：应用是产品，助手是总线。不要让录音机/日历没有自己的主按钮。',
  source: { kind: 'launch', label: '发布会 · Pixel 11', href: 'reports/googlepixel11.html' }
},

/* ===== 2026-09-20 增量：iOS 27 正式版 / 澎湃 OS 3 月更 / OriginOS 7 正式发布 / Good Lock 适配收尾 ===== */

{
  name: '闹钟音量与铃声音量解绑',
  product: 'clock',
  brands: ['apple'],
  desc: 'iOS 27 在「设置 · 声音与触感」里把闹钟音量从铃声音量中拆出来，两者不再共用一个滑块。此前调小铃声会连带把闹钟调小导致睡过头，或反过来被满音量通知吓到。',
  note: '零成本、高频痛点、不看硬件——最该优先搬的一类。验收要拆细：闹钟、计时器、通知三者是否都独立；静音/勿扰模式下闹钟是否照常响。',
  source: { kind: 'update', label: '系统更新 · iOS 27 正式版', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/2026/09/14/50-new-things-iphone-can-do-ios-27/' }
},
{
  name: '视频任意一帧直接存成照片',
  product: 'gallery',
  brands: ['apple'],
  desc: 'iOS 27 支持把视频里的某一帧直接存为照片，不用截图再裁。拍小孩、宠物这类动体时，能从一段视频里挑出最清晰的一帧。',
  note: '体量小但用一次就回不去。实现上有两个坑：存下来的帧要不要继承原视频的 HDR / 运动照片元数据；以及它会不会被「重复照片」检测误判成重复项。',
  source: { kind: 'update', label: '系统更新 · iOS 27 正式版', href: 'updates/apple-ios27.html', url: 'https://www.macobserver.com/tips/round-ups/how-to-save-still-frame-from-video-as-photo-ios-27/' }
},
{
  name: '快捷指令用一句话生成',
  product: 'labs',
  brands: ['apple'],
  desc: 'iOS 27 的「描述一个快捷指令」：点加号、用自然语言写出想要的效果（离开公司时给家人发 ETA、CarPlay 连上时播某个播放列表），系统自动把步骤拼出来，之后还能继续用口语微调或手动改步骤。',
  note: '快捷指令多年「能做但没人用」，卡点从来不是能力而是搭积木的编辑成本，自然语言生成正打在这点上。前提是生成结果必须可展开、可手动改，否则出错时用户无从排查。旧编辑器仍要保留。',
  source: { kind: 'update', label: '系统更新 · iOS 27 正式版', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/roundup/ios-27/' }
},
{
  name: '密码 App：泄露提醒 + 应用内直接改密码',
  product: 'passwords',
  brands: ['apple'],
  desc: 'iOS 27 的「密码」App 会提示哪些账号已卷入泄露，并支持在应用内直接发起修改流程，不用自己去网站找改密码入口。',
  note: '密码管理正从浏览器的附属能力升级成系统级独立 App。要做得先定三件事：泄露检测的数据源与更新频率、改密码深链的站点覆盖率、跨端同步的加密与账号恢复路径。',
  source: { kind: 'update', label: '系统更新 · iOS 27 正式版', href: 'updates/apple-ios27.html', url: 'https://www.macrumors.com/roundup/ios-27/' }
},
{
  name: 'Good Lock 24 模块收尾适配 One UI 9',
  product: 'labs',
  brands: ['samsung'],
  desc: '9 月 2 日起 Good Lock 的 24 个模块（其中 2 个非全球可用）全部兼容 One UI 9；随后 Home Up 18.0.00.36 修整合侧屏不显示最近应用、DIY 主屏项目偶发不显示，NavStar 9.0.00.16 修导航栏按钮间距与折叠/平板 UI，One Hand Operation+ 9.3.13.0 修重启后手势失效。',
  note: '真正值得学的不是功能，是节奏管理：beta 期公开「还有几个模块没适配」的清单，逐周收敛，稳定版前清零。tOS 若也要建玩机模块池，需要同样的兼容度看板，否则用户升级后第一反应是「我的模块废了」。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html' }
},
{
  name: '小米换机 Mi Mover 4.6.1.7（9/16 月更）',
  product: 'clone',
  brands: ['xiaomi', 'redmi'],
  desc: '9 月 16 日应用商店更新：Mi Mover 4.6.1.7（38.71MB）、家人守护 Family Guard 3.14.09.04.00、HyperOS 录屏 4.16.2.8.1、HyperOS 壁纸等一批系统应用同日刷新。',
  note: '换机是换机周期里唯一被高频使用的工具，版本迭代如此密集说明仍在补兼容性。tOS 换机该盯的不是传输速度（已有公开 benchmark 可对标），而是「旧机侧数据项覆盖率」——通讯录/微信记录/桌面布局/系统设置，哪项漏了用户立刻感知。',
  source: { kind: 'update', label: '系统更新 · HyperOS 3', href: 'updates/xiaomi-hyperos3.html', url: 'https://zh-cn.xiaomi-miui.gr/hyperos-4-full-changelog-new-features/' }
},
{
  name: '跨苹果互联：通知同步、微信镜像回复、云相册同步',
  product: 'clone',
  brands: ['xiaomi', 'redmi'],
  desc: '澎湃 OS 3 打通苹果设备：iPhone 通知同步到小米手机、可镜像并回复微信/QQ、文件照片视频互传、云相册同步、一键热点与位置共享；Mac 上可开三个手机应用窗，iPad 上跑 HyperOS 桌面并支持多任务。同期新增独立「密码」App 打通苹果生态。',
  note: '这是把「换机」从一次性迁移工具，升级成跨生态常驻通道——用户不必二选一。若目标市场是安卓换安卓，优先级不高；但若用户群里存在 iOS 转换者，这一步直接决定首周留存。',
  source: { kind: 'update', label: '系统更新 · HyperOS 3', href: 'updates/xiaomi-hyperos3.html', url: 'https://nokiamob.net/2025/09/24/hyperos-3-global-released-new-ui-ai-tools-and-cross-device-features/' }
},
{
  name: '新增独立「密码」App 并打通苹果设备',
  product: 'passwords',
  brands: ['xiaomi', 'redmi'],
  desc: '澎湃 OS 3.0 版本更新中新增独立的密码管理工具，官方表述是「打通苹果设备，实现更便捷的密码管理体验」，与高级数据保护、双重认证登录同批上线。',
  note: '和苹果同期押注同一件事，说明密码管理正被重新定义为系统级 App 而非浏览器功能。要跟进的话，先解决跨端同步的加密与恢复，再谈填充体验；否则用户不敢把真密码放进来。',
  source: { kind: 'update', label: '系统更新 · HyperOS 3', href: 'updates/xiaomi-hyperos3.html', url: 'https://nokiamob.net/2025/09/24/hyperos-3-global-released-new-ui-ai-tools-and-cross-device-features/' }
},
{
  name: '锁屏直接扫码，无需先解锁',
  product: 'scan',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 在锁屏界面直接给出扫码入口，不用解锁再去找扫一扫。国内支付/加好友/取餐都是高频动作，解锁那一步是纯摩擦。',
  note: '典型的「入口前移」改动，成本低收益高。安全边界要画死：锁屏扫码只允许调起相机 + 识别结果，绝不暴露通知内容、相册或付款码列表，否则就是隐私事故。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.ithome.com/1/002/974.htm' }
},
{
  name: '相册主动推荐重复与模糊照片供清理',
  product: 'gallery',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 相册会主动挑出重复、模糊的相似照片并给出清理建议，不用用户自己翻几千张图找。',
  note: '苹果做的是 Clean Up 消除路人，vivo 做的是「批量识别该删的」——后者更贴近存储焦虑，也更实用。风险集中在误删：必须可逐张预览、可撤销、默认不自动执行。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: '日历从录音里自动提取待办',
  product: 'calendar',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 日历可识别录音内容里的待办事项并自动生成日程，把「说完再手动记下来」这一步省掉。',
  note: '这条把录音机和日历打通了——录音机的产出不该只是一份音频和摘要，而是可落库的结构化日程。tOS 若已有会议转写，最值钱的下一步就是往日历/待办落，而不是再优化一次摘要措辞。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: '小 V 记忆卡：锁屏记录并关联上下文',
  product: 'notes',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 新增「小V记忆卡」，可在锁屏直接记录，并与既有上下文关联；配合小 V Pro 的长期记忆，把收藏的攻略、相册截图、历史笔记串成一份旅行路书。',
  note: '记事本的价值正从「记下来」转向「被 AI 取用」。做之前先定三件事：内容存在哪、AI 读取的粒度、用户能否查看并删除某条记忆。记忆可见可控是信任前提，缺了它功能越强越吓人。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: '存储压缩 2.0：256GB 机型最多释放约 20GB',
  product: 'files',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 的存储压缩 2.0 针对长期不用的应用做压缩以释放空间，官方称 256GB 设备最多可腾出约 20GB。',
  note: '与荣耀 Storage Space 2.0 是同一思路，说明「不动用户文件也能瘦身」已成共识。验收盯两点：压缩后应用首次启动的解压耗时是否可接受，以及压缩是否影响后台保活与通知到达。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: '双路定向播音：外放与蓝牙同时出声',
  product: 'player',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 支持手机外放与蓝牙设备同时输出音频，解决一人戴耳机、另一人只能跟着外放的场景。',
  note: '小众但需求明确。实现难点是两条通路的延迟对齐——蓝牙有固有延迟，不做补偿会有明显回声/重影感。这类功能适合放在音频设置的进阶层，不必占一级入口。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},
{
  name: '游戏防眩光模式（官方称视觉舒适度 +29%）',
  product: 'labs',
  brands: ['vivo', 'iqoo'],
  desc: 'OriginOS 7 新增游戏防眩光模式，官方称视觉舒适度提升约 29%；同期提供使用时长预测与充电时长预测。',
  note: '把「护眼」做成游戏场景的独立开关，比全局护眼更贴合场景。可借鉴的是触发方式：应能被游戏启动自动带入，而不是每次手动开——手动开的设置等于不存在。',
  source: { kind: 'update', label: '系统更新 · OriginOS 7', href: 'updates/vivo-originos.html', url: 'https://www.fonearena.com/blog/492411/vivo-originos-7-features-preview-program-registrations-india.html' }
},

/* ========== vivo X500 发布会（2026-09-21）新增 ========== */

{
  name: '蓝心大模型 4.0 驱动的小 V：端云协同 + 长期记忆',
  product: 'assistant',
  phones: ['vivox500'],
  desc: 'vivo X500 首发蓝心大模型 4.0，小 V 支持更长上下文与端云协同推理，配合小 V 记忆卡把用户收藏的攻略、截图、历史笔记串成可复用的“旅行路书”等个性化内容。',
  note: '语音助手真正的护城河不是“能对话”，而是“记得住、用得上”。vivo 把记忆做成锁屏可记、跨 App 关联的卡片，方向对。落地三前提：记忆存在哪、AI 读取粒度、用户能否查看/删除某条——缺了可见可控，功能越强越像监控。',
  source: { kind: 'launch', label: '发布会 · vivo X500', href: 'reports/vivox500.html', url: 'https://www.ithome.com/1/003/305.htm' }
},

{
  name: '相册 HDR 影像：17EV 动态范围 + 蔡司色彩',
  product: 'gallery',
  phones: ['vivox500'],
  desc: 'vivo X500 主摄蓝图光御900（1/1.28″）支持 17EV 高动态范围与蔡司自然色彩，相册可完整呈现高光到暗部细节，并保留蔡司风格影调。',
  note: '高动态范围 capture 只是第一步，相册能否“无损呈现 + 选择性压高光”才决定用户感知。建议相册对 HDR 照片默认开启动态范围预览，并提供“高光/阴影”一键微调，而不是只在相机端卷参数。',
  source: { kind: 'launch', label: '发布会 · vivo X500', href: 'reports/vivox500.html', url: 'https://www.ithome.com/1/003/305.htm' }
},

/* ========== One UI 9 稳定版（2026-09-16 S26 系列首发）新增 ========== */

{
  name: '录音机结构化摘要：自动生成带标题+表格的大纲',
  product: 'recorder',
  brands: ['samsung'],
  desc: 'One UI 9（9/16 起 S26 系列首发）把录音机摘要从“仅 3 条要点”升级为带标题和表格的结构化大纲，直接弥补此前摘要过简、漏关键信息的短板。',
  note: '这是把“摘要可用性”做对的最小一步——结构化输出比纯要点能读得多。但转录准确性（多口音失效、29% 崩溃）仍是根因，摘要再漂亮也救不了烂转录。tOS 若做会议录音摘要，应让“结构化大纲”成为默认格式，并开放要点级编辑。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-voice-recorder.html', url: 'https://www.sammobile.com/news/galaxy-z-fold-6-flip-6-get-stable-one-ui-9-0-update/' }
},

{
  name: '文件管理文档扫描：弯曲书页校正 + 去手指',
  product: 'files',
  brands: ['samsung'],
  desc: 'One UI 9 的 My Files 文档扫描升级：自动校正弯曲书页/折角，并去除握纸手指，填补此前 S25 缺失的部分功能。',
  note: '扫描去手指/弯页是“拍文档”场景的真痛点，但这类能力更适合放在相机或专门的扫描 App，放在文件管理里入口偏深。若 tOS 做文档扫描，建议独立入口 + 自动检测文档边缘触发，而不是埋在文件管理器三级菜单。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-my-files.html', url: 'https://www.sammobile.com/news/galaxy-z-fold-6-flip-6-get-stable-one-ui-9-0-update/' }
},

/* ========== 2026-09/10 四大旗舰发布会（OPPO Find X10 / 小米18 Pro / 荣耀 Magic9 / 华为 Mate 90）新增 ========== */

{
  name: '哈苏全焦段 8K 电影机：双 2 亿像素主摄',
  product: 'gallery',
  phones: ['oppofindx10'],
  desc: 'OPPO Find X10 标准版后置双 2 亿主摄 + 超广角，Pro Max 上探到三 2 亿传感器，联合哈苏做全焦段 8K 级解析，并配哈苏增距镜外设。',
  note: '「双 2 亿 / 三 2 亿」是像素军备，真实价值在 8K 视频与高倍裁切，而非高分辨率照片本身。相册侧需声明能否无损呈现 8K/2 亿原片，避免「拍得到、存不下、看丢失」。',
  source: { kind: 'launch', label: '发布会 · Find X10', href: 'reports/oppofindx10.html', url: 'https://www.oppo.com/cn/' }
},

{
  name: '端侧 AndesGPT：Agent 化小布助手',
  product: 'assistant',
  phones: ['oppofindx10'],
  desc: 'ColorOS 17 预装端侧 AndesGPT 大模型（已完成备案），小布助手升级为系统级 Agent，可拆解复杂任务并跨应用执行。',
  note: '端侧大模型是隐私卖点，Agent 化是系统主战场。tOS 海外机更该强调 on-device：转写/纪要默认不出网，云端当增强而不是前提。别为演示视频里的「一句话订餐」买单，先看真实任务完成率。',
  source: { kind: 'launch', label: '发布会 · Find X10', href: 'reports/oppofindx10.html', url: 'https://www.oppo.com/cn/' }
},

{
  name: '双 2 亿徕卡三摄：全焦段高解析裁切',
  product: 'gallery',
  phones: ['mi18pro'],
  desc: '小米 18 Pro / Pro Max 均搭载徕卡三摄，2 亿主摄（1/1.28″）+ 2 亿潜望长焦（1/1.56″，3.2 倍光学）+ 5000 万超广角，全焦段高解析裁切一致性。',
  note: '双 2 亿的意义不在像素数，而在全焦段裁切一致性。相册应提供高倍裁切后仍清晰的无损导出，把 2 亿像素变成「后期自由」，否则只是相机参数。',
  source: { kind: 'launch', label: '发布会 · 小米 18 Pro', href: 'reports/mi18pro.html', url: 'https://technewsreel.com/gadgets/xiaomi-18-pro-and-pro-max-debut-with-dual-200mp-cameras-and-2nm-chips' }
},

{
  name: 'AI 智窗背屏 + 硬件级智能隐私显示',
  product: 'labs',
  phones: ['mi18pro'],
  desc: '小米 18 Pro 系列配备功能型副屏（2.7″/2.9″）显示通知、时间与快捷操作，主屏则叠加硬件级「智能隐私显示」限制可视角度。',
  note: '背屏是差异化，隐私屏是安全刚需。tOS 若做隐私显示，应让「防窥」成为可一键切换的硬件级开关，并明确背屏与主屏的权限隔离——背屏显示通知时不能泄露敏感内容。',
  source: { kind: 'launch', label: '发布会 · 小米 18 Pro', href: 'reports/mi18pro.html', url: 'https://technewsreel.com/gadgets/xiaomi-18-pro-and-pro-max-debut-with-dual-200mp-cameras-and-2nm-chips' }
},

{
  name: 'ARRI LogC3 电影曲线 + 87 款 Look 直出',
  product: 'gallery',
  phones: ['honormagic9'],
  desc: '荣耀 Magic9 Pro Max 携手阿莱（ARRI），把 LogC3 曲线、AWG3 广色域、9 大主题 87 套 ARRI Look 原生植入影像管线，打通拍摄、监看、后期，普通用户免调色直出电影感。',
  note: '这是「把专业后期工作流简化到移动端」的标杆。tOS 相册若能内置「电影风格滤镜 + Log 曲线一键切换」，比单纯堆像素更能打。但核心能力集中在 Pro Max，标准版只给同源双 2 亿、缺收音与增距镜生态。',
  source: { kind: 'launch', label: '发布会 · Magic9', href: 'reports/honormagic9.html', url: 'https://www.163.com/dy/article/L8NDIUAE0511JHLI.html' }
},

{
  name: '行业首发电影级枪麦：片场级收音',
  product: 'recorder',
  phones: ['honormagic9'],
  desc: '荣耀 Magic9 Pro Max 行业首发电影级枪麦，搭配双 1216 扬声器，获 SGS 收音与外放双认证，让手机视频录制获得片场级收音效果。',
  note: '收音是手机拍视频最被低估的一环。tOS 录音/录像应把「定向拾音 + 降噪」做成可感知的能力，而不是只在参数页堆「双扬声器」。枪麦外设是 Pro Max 独占，标准版用户需降低预期。',
  source: { kind: 'launch', label: '发布会 · Magic9', href: 'reports/honormagic9.html', url: 'https://www.163.com/dy/article/L8NDIUAE0511JHLI.html' }
},

{
  name: 'YOYO 智能体：一键妙记 + AI 通话助理',
  product: 'assistant',
  phones: ['honormagic9'],
  desc: 'MagicOS 11 接入与阿里联合打造的 397B 智能体大模型，YOYO 助手新增一键妙记、AI 通话助理，并首发系统级 Agent Harness 商用，可辅助接听客服电话、碎片化信息分类整理。',
  note: '「一键妙记」是碎片化信息整理的真需求。tOS 语音助手应把「通话/会议 → 妙记 → 可检索」做成默认闭环，而不是让用户手动导出。397B 参数是营销点，真实价值在端侧响应与隐私边界。',
  source: { kind: 'launch', label: '发布会 · Magic9', href: 'reports/honormagic9.html', url: 'https://news.qq.com/rain/a/20261005A07D5X00' }
},

{
  name: '逻辑折叠 τ 芯片：架构换性能',
  product: 'labs',
  phones: ['huaweimate90'],
  desc: '华为 Mate 90 全系搭载基于「韬定律」的逻辑折叠 τ 芯片（麒麟 9030/9035/9050 Pro），通过三维重构布线把晶体管密度提升至 238 MTr/mm²（+28%），在制程不变前提下换性能。',
  note: '架构创新绕开制程瓶颈，是自研体系的护城河。tOS 无需对标「逻辑折叠」名词，但要理解其内核：在受限条件下用架构/封装换体验。对用户可感知的是流畅度与整机性能，而非技术名词。',
  source: { kind: 'launch', label: '发布会 · Mate 90', href: 'reports/huaweimate90.html', url: 'https://www.rmzxw.com.cn/c/2026-10-08/3985250.shtml' }
},

{
  name: '首发四卡三待：一部手机应对多场景',
  product: 'clone',
  phones: ['huaweimate90'],
  desc: '华为 Mate 90 系列首发四卡三待，三卡均可通话、上网、收发短信，成为用户的「数字分身」，配合卫星通信能力。',
  note: '「四卡三待」是通信场景的差异化，对多卡商务用户是刚需。tOS 换机/双卡管理应把「多卡主从切换 + 各自独立的流量/通话策略」做成清晰的设置，而不是让用户翻三层菜单。',
  source: { kind: 'launch', label: '发布会 · Mate 90', href: 'reports/huaweimate90.html', url: 'https://news.qq.com/rain/a/20261001A0AJIH00' }
},

{
  name: 'HarmonyOS 7 软硬芯云垂直整合 + 超线程',
  product: 'assistant',
  phones: ['huaweimate90'],
  desc: 'Mate 90 搭载 HarmonyOS 7，麒麟 9050 Pro 的 CPU 支持超线程，配合 3DGS 渲染加速，鸿蒙生态破 9000 万设备、45 万应用 + 3.5 万游戏。',
  note: '软硬芯云垂直整合是鸿蒙的核心叙事，但「超线程 + 45 万应用」对海外用户仍是生态壁垒而非体验优势。tOS 若做助手生态，应先解决「能用、好用」的存量应用适配，而非堆生态数量。',
  source: { kind: 'launch', label: '发布会 · Mate 90', href: 'reports/huaweimate90.html', url: 'https://www.rmzxw.com.cn/c/2026-10-08/3985250.shtml' }
},

/* ========== One UI 9 扩展推送 + iOS 27.0.1（2026-10）系统更新新增 ========== */

{
  name: 'My FanCam：视频 AI 追焦选定人物',
  product: 'gallery',
  brands: ['samsung'],
  desc: 'One UI 9 稳定版（10/7 起扩展至 S24 / Z Fold6）新增 My FanCam，录制视频时自动跟随并居中选定人物，无需手动重新构图。',
  note: 'AI 追焦是演出/运动/亲子场景的差异化，但「选定人物」的入口与准确性是关键。tOS 相册若做追焦，应让「锁定主体」操作简单到一次点选，而非进三层菜单调参。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://www.sammobile.com/news/galaxy-z-fold-6-flip-6-get-stable-one-ui-9-0-update/' }
},

{
  name: 'Security Brief：Now Brief 内聚合安全告警',
  product: 'labs',
  brands: ['samsung'],
  desc: 'One UI 9 的 Security Brief 把恶意软件、来源不明 App、权限滥用等风险信号聚合到 Now Brief 卡片，并新增 Privacy Alerts 用端侧 AI 标记后台可疑权限访问。',
  note: '把安全从「埋进设置」拉到「前置卡片」，是产品思维的进步。tOS 若做安全提醒，应把「风险可视化 + 一键处置」做成默认，而非只弹一次性通知。端侧 AI 标记是可借鉴的隐私友好路径。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://myceliumsys.com/2026/10/07/one-ui-9-galaxy-s24-rollout' }
},

{
  name: 'iOS 27.0.1：修复 Face ID 重启与相机伪影',
  product: 'gallery',
  brands: ['apple'],
  desc: 'iOS 27.0.1（9/28）修复 Face ID 认证失败后意外重启、iPhone 18 Pro 2x 相机色彩伪影、通知中心+控制中心同时打开导致的触控冻结，并预防性处理 AT&T iPhone 18 Pro Max 蜂窝断连。',
  note: '这是「发布后快速修 Bug」的标准动作，说明 iOS 27 首发仍有稳定性欠账。tOS 也应建立「发布后 2 周内高频修 Bug」的节奏，用点版本建立用户信任，而不是等大版本。',
  source: { kind: 'update', label: '系统更新 · iOS 27.0.1', href: 'updates/apple-ios27.html', url: 'https://www.macworld.com/?post_type=post&p=2986799' }
},

{
  name: 'One UI 9 落地 S24 系列：老旗舰终于吃上',
  product: 'labs',
  brands: ['samsung'],
  desc: 'One UI 9 稳定版 10/12 登陆美国(T-Mobile/AT&T 的 S24 系列 + 解锁版 Z Fold6/Flip6，约 3.9GB，构建 S928USQU6EZIF，九月安全补丁) 与欧洲/印度同日，韩国 10/6 先行。S24 用户补齐 My FanCam、Now Brief 生成式卡片、Call Brief 通话屏幕信息、Security Brief 与 Privacy Alerts。',
  note: '旗舰系统更新「分批到老机型」是行业常态，但跨代旗舰拖 1 个月才吃上稳定版，体验落差明显。tOS 应给「老机型更新日历」透明可视，避免用户靠论坛拼时间线。',
  source: { kind: 'update', label: '系统更新 · One UI 9 稳定版', href: 'updates/samsung-oneui9-beta.html', url: 'https://www.androidhire.com/one-ui-9-galaxy-s24-us-update' }
},

{
  name: 'iOS 27.1：折叠专属软件（仅 iPhone Duo）',
  product: 'labs',
  brands: ['apple'],
  desc: 'iOS 27.1 于 10/12 抢先向 iPhone Duo 推送（构建 24A94425，替换预装 24A94232），为 10/23 开售做准备：内屏 7.6″ Split View 双开并排 App、开合/姿态自适应布局、重设计 Dynamic Island、Call Context 来电信息组件、StandBy 适配折叠姿态。其他 iPhone 走 iOS 27.2 节奏。',
  note: 'iOS 把折叠形态当成「一次大版本专属适配」而非通用能力，说明折叠 UI 的工程量级。tOS 若规划折叠/双屏，应把「分屏/姿态自适应/外屏预览」作为独立产品模块立项，而非挂在通用主题里。',
  source: { kind: 'update', label: '系统更新 · iOS 27.1', href: 'updates/apple-ios27.html', url: 'https://www.macobserver.com/news/apple-releases-ios-27-1-update-for-iphone-duo-ahead-of-launch/' }
},

/* ========== iPhone Duo（2026-10-23 开售）新增 ========== */

{
  name: 'Siri AI 折叠版：屏幕感知 + 跨 App 编排，Duo 独占五语种',
  product: 'assistant',
  phones: ['iphoneduo'],
  desc: 'iPhone Duo 搭载 iOS 27.1，Siri AI 支持屏幕感知与跨 App 编排；随 Duo 上线法/日/韩/葡/西五种语言，但中国大陆与欧盟仍暂不提供。',
  note: '语音助手真正的护城河是「看得懂屏幕、能替你跨 App 办事」。苹果把 Siri AI 作为折叠专属卖点之一，方向对；但区域限制（EU/中国不上线）对国内用户是硬伤，tOS 海外机更该强调 on-device 与合规路径。',
  source: { kind: 'launch', label: '发布会 · iPhone Duo', href: 'reports/iphoneduo.html', url: 'https://www.apple.com/iphone-duo/' }
},

{
  name: 'StandBy 折叠姿态适配：双屏皆可当时钟与相框',
  product: 'clock',
  phones: ['iphoneduo'],
  desc: 'iOS 27.1 让 StandBy 在 iPhone Duo 的内屏与外屏都能显示时钟、照片、小组件与日历，不接电也可常亮，折叠/半开姿态自动适配布局。',
  note: '把「充电时的副屏」做成折叠双屏通用能力，是 iPhone 首次。tOS 若有折叠/双屏规划，也应把 StandBy 类常亮场景前置，而不是只卷主屏息屏显示。',
  source: { kind: 'launch', label: '发布会 · iPhone Duo', href: 'reports/iphoneduo.html', url: 'https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/' }
},

{
  name: '折叠形态独占交互：外屏 Duo Preview + Smart Take + 半折支架',
  product: 'labs',
  phones: ['iphoneduo'],
  desc: 'iPhone Duo 的外屏 Duo Preview 给被拍者实时预览、Smart Take 端侧 AI 等所有人就绪后自动拍摄、Kid Cue 外屏播放动画引导儿童看镜头；半折可立起当支架免手持自拍。这些只有折叠形态才做得出来的交互，是 Duo 影像体验的核心差异点。',
  note: '折叠屏的影像价值不在像素，而在「形态独占玩法」。外屏预览/Smart Take/半折支架这类交互，普通直板机复制不了，正是 tOS 规划折叠时应优先复刻的方向——功能级、可感知、不靠参数堆砌。',
  source: { kind: 'launch', label: '发布会 · iPhone Duo', href: 'reports/iphoneduo.html', url: 'https://www.apple.com/iphone-duo/' }
},

/* ========== iQOO Neo 12（2026-10-28 发布）新增 ========== */

{
  name: '蓝心小VPro 系统级 Agent 首登 Neo 数字旗舰',
  product: 'assistant',
  phones: ['iqooneo12'],
  desc: 'iQOO Neo 12 (10/28 发布) 出厂预装 OriginOS 7 + 蓝心大模型4.0，蓝心小VPro 系统级 Agent（任务拆解 + 跨应用自主执行，可调用 6000+ 原子能力）首次下放到 Neo 系列；配合寰宇电竞 Wi-Fi 三芯片保障游戏弱网下的语音与跨应用体验。',
  note: '语音助手要学的不是「更多指令」，而是「能替我跨 App 把事干完」。Agent 化是方向，但成功率依赖端侧模型与原子能力覆盖；性能机散热/网络余量更大，更适合做「边玩边用助手」这类直板旗舰难落地的场景。',
  source: { kind: 'launch', label: '发布会 · iQOO Neo 12', href: 'reports/iqooneo12.html', url: 'https://www.iqoo.com/' }
},

/* ========== 三星 W27（2026-10-29 发布）新增 ========== */

{
  name: 'Galaxy AI 商务套件：Now Brief + 智能收藏 + 即圈即搜',
  product: 'assistant',
  phones: ['samsungw27'],
  desc: '三星心系天下 W27 (10/29 发布，11/13 开售) 出厂预装 One UI 9 + Galaxy AI 商务套件：Now Brief 生成式可编辑每日卡片、智能收藏（意图识别收藏/场景推荐）、即圈即搜（Circle to Search）深度整合；8.0″ 内屏、215g 轻量机身、2亿像素主摄、天通卫星通信，顶配 W27 Ultra 内置 S Pen。',
  note: '商务套件的价值在「主动」——Now Brief 把分散信息聚成一张卡，比各 App 各自推送更省心；即圈即搜的全局圈选交互（长按 Home 圈选即搜）也值得抄。tOS 可借鉴「每日简报」而非堆通知的思路。',
  source: { kind: 'launch', label: '发布会 · 三星 W27', href: 'reports/samsungw27.html', url: 'https://www.samsung.com/cn/' }
},

/* ========== 华为双十一焕新（2026-10-28）新增 ========== */

{
  name: '鸿蒙 7 小艺 + 实况窗：系统级智能体与统一动态信息',
  product: 'assistant',
  phones: ['huawei-1111'],
  desc: '华为双十一焕新季 (10/28) 主力 Pura 90 Plus / 畅享100 系列出厂预装 HarmonyOS 7：小艺助手支持系统级任务理解与跨设备协同；实况窗（Live Window）统一呈现外卖/出行/计时等动态信息，胶囊形态常驻状态栏与锁屏。',
  note: '鸿蒙的强项在「系统级 + 跨设备」——小艺能借分布式软总线调度附近设备能力，实况窗把多 App 动态收口到一处。tOS 若做助手，应优先打通「跨端调用 + 统一动态入口」，而不是只做单设备问答。',
  source: { kind: 'launch', label: '发布会 · 华为双十一焕新', href: 'reports/huawei-1111.html', url: 'https://www.huawei.com/cn/' }
},

/* ========== OPPO Reno17 系列（2026-11-16 发布）新增 ========== */

{
  name: '全焦段 4K 超清 6 秒长实况',
  product: 'gallery',
  phones: ['opporeno17'],
  desc: 'Reno17 系列把实况照片从 3 秒延长到 4K 超清 6 秒，主摄/超广角/潜望全焦段统一支持；6 秒能容纳「有前因后果的小情节」，配合实况随心贴可在拍摄后追加贴纸与文字。',
  note: '实况升级的方向不是单纯拉长秒数，而是让「一瞬间的动态情绪」有完整叙事空间。做这个功能要同步解决跨焦段一致性（切焦段不掉画质）和社媒超清直发，否则用户拍完仍会退回静态照。',
  source: { kind: 'launch', label: '发布会 · Reno17', href: 'reports/opporeno17.html', url: 'https://mobile.it168.com/a2026/1116/6957/000006957937.shtml' }
},
{
  name: '实况调色盘 + Natural Tone 3.0 肤色保真',
  product: 'gallery',
  phones: ['opporeno17'],
  desc: '实况调色盘提供一套独立于静态照片的调色链路，用 Natural Color 色彩还原引擎与 Natural Tone 3.0 真实感引擎，让滤镜氛围变化时不牺牲人像肤色自然通透；拍完可原生超清直发主流社交平台，不经二次压缩。',
  note: '这是「氛围感 vs 真实肤色」这个老矛盾的工程化解法：先锁肤色区域再调氛围。自有产品若做视频/实况调色，应把人像保护做成默认能力，而不是让用户手动蒙版；另外「直发不压缩」在微信等平台尤其影响成片观感。',
  source: { kind: 'launch', label: '发布会 · Reno17', href: 'reports/opporeno17.html', url: 'https://finance.sina.cn/tech/2026-11-20/detail-inizkqhz5533257.d.html' }
},
{
  name: '奇遇喵 3D 冰透悬浮工艺 2.0 主题',
  product: 'theme',
  phones: ['opporeno17'],
  desc: 'Reno17「奇遇喵」配色用百万颗微透镜加图案化镀膜，让背板上的 3D 喵喵随视角左右探头、轮廓与悬浮层次随光影变化；配套专属星瞳镜组与猫眼渐变。',
  note: '主题商城不只卖壁纸，硬件工艺本身也能成为主题内容——随视角变化的效果若能在锁屏/壁纸层做数字孪生，是主题付费的新入口。但要注意这类效果高度依赖硬件，移植到老机型会落差明显。',
  source: { kind: 'launch', label: '发布会 · Reno17', href: 'reports/opporeno17.html', url: 'https://www.oppo.com/cn/' }
},

/* ========== 小米 18 Pro 巴黎全球发布（2026-11-17）新增 ========== */

{
  name: '后置副屏首次出海：不翻转即看通知 / 后置自拍取景',
  product: 'labs',
  phones: ['mi18proglobal'],
  desc: '小米 18 Pro 系列在 11/17 巴黎全球发布会上首次把后置副屏带到国际市场（上代 17 Pro 副屏仅限中国）；副屏可用于后置主摄自拍取景、免翻转查看通知与实时信息，背面面板设计同步更新。',
  note: '副屏要立住，必须找到主屏做不到的独占场景——后置自拍取景、外卖进度常显、通知速览都是高频刚需。如果只当第二个时钟用，用户新鲜两天就关掉。做形态创新时先列「独占场景清单」再决定硬件。',
  source: { kind: 'launch', label: '发布会 · 小米 18 Pro 全球', href: 'reports/mi18proglobal.html', url: 'https://www.techturco.com/en/phones/turkey-launch-date-announced-for-xiaomi-18-pro-and-104113' }
},
{
  name: '隐私显示屏：公共场合的信息遮蔽',
  product: 'labs',
  phones: ['mi18proglobal'],
  desc: '小米 18 Pro 全球版加入隐私显示技术，配合 OLED LTPO 120Hz 面板，可在公共场合限制侧向视角的信息可见性，减少旁人窥屏风险。',
  note: '隐私屏是「低成本、高可感知」的功能：不改变交互逻辑，只在显示层做视角控制。自有产品若在通知、密码输入、支付码场景做定向遮蔽，用户价值直接且容易演示；要注意左右视角与亮度损失需实测调校。',
  source: { kind: 'launch', label: '发布会 · 小米 18 Pro 全球', href: 'reports/mi18proglobal.html', url: 'https://www.gsmoutlook.com/?p=5325' }
},

/* ========== 系统更新 · 2026-11 新增 ========== */

{
  name: 'iOS 27.2 照片 SynthID 隐形水印',
  product: 'gallery',
  brands: ['apple'],
  desc: 'iOS/iPadOS/macOS/visionOS 27.2 起，照片 App 的 Clean Up（清理）、Extend（扩展）、Spatial Reframing（空间重构）以及 Image Playground、Image Wand 这五项生成式工具编辑或生成的图像，会嵌入肉眼不可见的 SynthID 水印；普通裁剪、旋转、调曝光、滤镜不生成新画面，不在标记范围。可用 synthid.com 查验，27.2 之前的旧图不会被补标。',
  note: '边界划得很讲究：不是「修过的图」都打标，而是「被生成式 AI 改过画面」的才打标——抹掉一个路人就进另一类别。自有产品若做 AI 修图，值得跟进行业水印标准以便溯源；同时要在 UI 里说明覆盖范围，避免用户误以为所有编辑都被标记。',
  source: { kind: 'update', label: '系统更新 · iOS 27.2', href: 'updates/apple-ios27.html', url: 'https://support.apple.com/zh-cn/149076' }
},
{
  name: 'iOS 27.2 共享相簿：说明 / 评论 / 防重复 / 过期提醒',
  product: 'gallery',
  brands: ['apple'],
  desc: 'iOS 27.2 的「照片」共享相簿新增编辑说明与评论、避免重复添加照片，并可在相簿过期前显示提醒，让参与者及时保存重要照片和视频。',
  note: '共享相簿的痛点从来不是「能不能建」，而是「照片散、重复多、过期没通知」。这四项都是小改动但对家庭/旅行共享场景很实在——自有产品做共享相册时，应把去重、到期提醒、评论放在功能清单前列，而不是先堆 AI 特效。',
  source: { kind: 'update', label: '系统更新 · iOS 27.2', href: 'updates/apple-ios27.html', url: 'https://support.apple.com/zh-cn/149076' }
},
{
  name: 'iOS 27.2 Siri AI 新增五语种（中/欧仍受限）',
  product: 'assistant',
  brands: ['apple'],
  desc: 'iOS 27.2 为 Siri AI 新增法语、日语、韩语、葡萄牙语、西班牙语支持；但中国大陆与欧盟地区仍无法使用全套 AI 能力。',
  note: '语言扩张看得到，但地区合规是硬约束：中国大陆与欧盟拿不到全套能力，说明 AI 助手的可用性地图比语言列表更值得关注。自有产品出海时，应先按地区拆功能矩阵，别把「已支持某语言」等同于「该地区全功能可用」。',
  source: { kind: 'update', label: '系统更新 · iOS 27.2', href: 'updates/apple-ios27.html', url: 'https://cj.sina.cn/articles/view/3173100602/bd21ac3a00101jqzc' }
},
{
  name: 'iOS 27.2 自拍年龄验证',
  product: 'labs',
  brands: ['apple'],
  desc: 'iOS 27.2 新增自拍年龄验证选项：无需身份证或信用卡，通过多角度面部采集，在本地加私有云完成年龄判断，采集的自拍在核验完成后立即删除不留存。',
  note: '用「一次性生物特征 + 本地优先 + 核验即删」替代证件验证，是隐私设计上的聪明取舍。做这类功能要把数据生命周期写进产品说明：采集了什么、存多久、何时删，比算法准确率更能建立信任。',
  source: { kind: 'update', label: '系统更新 · iOS 27.2', href: 'updates/apple-ios27.html', url: 'https://cj.sina.cn/articles/view/3173100602/bd21ac3a00101jqzc' }
},
{
  name: 'HyperOS 4 录音机时间轴大纲 + 静音跳过',
  product: 'recorder',
  brands: ['xiaomi'],
  desc: 'HyperOS 4 全球版录音机新增时间轴大纲（快速跳转到重点段落）、标记要点 AI 摘要、会议/通用模板，以及播放时自动跳过静音段；修复部分场景转写失败。EEA 版本参考 OS4.0.7.0.XFREUXM。',
  note: '录音机最有价值的不是「转成文字」，而是「让我不用听完整段」——时间轴大纲 + 静音跳过直接命中这个需求。做录音应用应把「定位重点」当作一级功能，转写只是其底座；长会议的静音段占比往往很高，跳过能显著缩短回听时间。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-hyperos3.html', url: 'https://www.tgoop.com/MIUIUpdatesTracker/48506' }
},
{
  name: 'HyperOS 4 记事本录音实时转写 + 模板化摘要',
  product: 'notes',
  brands: ['xiaomi'],
  desc: 'HyperOS 4 全球版记事本支持录音实时转写与自动摘要，提供会议、访谈、课堂、通用模板生成结构化笔记；可导入本地音频与图片，自动把内容整理成 AI 笔记。',
  note: '把「录音—转写—结构化」放进记事本而不是独立录音 App，减少了用户在不同应用间搬运内容的成本。模板化（会议/访谈/课堂）是关键：同样的转写引擎，套不同模板才输出可直接使用的结果，这点比「支持多少语言」更影响留存。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-hyperos3.html', url: 'https://www.91mobiles.com/hub/xiaomi-hyperos-4-schedule-released-globally/' }
},
{
  name: 'HyperOS 4 相册扫描/滑动提速与拍摄地点推荐',
  product: 'gallery',
  brands: ['xiaomi'],
  desc: 'HyperOS 4 相册图片扫描与滑动速度官方称最高提升 90%，修复地图显示错误与保存图片失败；相机新增拍摄地点推荐（识别附近位置并一键导航到拍摄点）、斜边测量精度优化。',
  note: '大图库的「秒开、秒滑」是相册最容易被低估的体验指标——用户未必说得出来，但卡顿一次就想换 App。拍摄地点推荐则是把「出片位置」变成可复用的创作资产，适合在自有相机的地点页做成可收藏、可导航的清单。',
  source: { kind: 'update', label: '系统更新 · HyperOS 4', href: 'updates/xiaomi-gallery.html', url: 'https://www.91mobiles.com/hub/xiaomi-hyperos-4-schedule-released-globally/' }
},
{
  name: '三星相册 Google 存储同步 + 释放空间',
  product: 'gallery',
  brands: ['samsung'],
  desc: '11/10 起三星为部分 One UI 9 设备开放 Gallery 与 Google 存储同步：同一三星账户 + Google 账户即可跨 Galaxy 手机/平板访问照片视频；「释放空间」在同步后移除本机原图、保留相册缩略图。15GB 免费空间与 Gmail/Drive/Photos 共用，按市场与机型分批启用。',
  note: '「同步后删原图」是个风险与收益并存的设计：省空间很实在，但用户必须清楚「本机已无原图、看原图要联网」。做这类功能要在确认弹窗里明确后果并保留一键回下载入口，否则断网时用户会以为照片丢了。',
  source: { kind: 'update', label: '系统更新 · 三星相册', href: 'updates/samsung-gallery.html', url: 'https://www.gatebase.cloud/zh/news/detail/samsung-gallery-adds-google-storage-sync-for-access-across-galaxy-devices-25546618' }
},
{
  name: 'One UI 9 相册 AI 截图分类与关键词搜索',
  product: 'gallery',
  brands: ['samsung'],
  desc: 'One UI 9 相册在 Screenshots 中把截图按二维码、收据、登机牌等可点击类别自动归类，并支持关键词搜索；状态栏新增蓝色隐私指示器提示正在共享位置的 App，点按直达权限管理。',
  note: '相册里的「凭证类截图」是高频刚需但长期被当作普通图片堆着。按二维码/收据/登机牌自动分类，把相册变成轻量信息库——自有产品可考虑先做「支付码/取件码/票据」三类，识别准确率和离线可用性是成败关键。',
  source: { kind: 'update', label: '系统更新 · One UI 9', href: 'updates/samsung-oneui9-beta.html', url: 'https://ua.news/cn/dovkolo-svitu/samsung-poshiriuie-one-ui-9-na-bilshe-pristroyiv-iz-novimi-shi-funktsiiami-engadget' }
},
{
  name: 'ColorOS 17 AI 修图师：一句话修图',
  product: 'gallery',
  brands: ['oppo'],
  desc: 'ColorOS 17 相册内置 AI 修图师，输入一句话即可复刻参考图风格或消除背景路人，保留 2K 画质与 HDR，不会过度磨皮；用自研达芬奇视觉理解大模型，无需跳转第三方修图 App。',
  note: '「一句话修图」的价值在降低操作门槛，但要守住两条底线：不牺牲画质（2K/HDR 保留）和不把人修失真（避免磨皮糊五官）。自有产品做对话式修图，建议把「改了什么」以可撤销的步骤呈现，让用户能回退而不是只能重来。',
  source: { kind: 'update', label: '系统更新 · ColorOS 17', href: 'updates/oppo-coloros17.html', url: 'https://www.sina.cn/news/detail/5363070467576981.html' }
},
{
  name: 'ColorOS 17 Photos：Flexible Image Export',
  product: 'gallery',
  brands: ['oppo'],
  phones: ['oppofindx10', 'opporeno17'],
  desc: '十一月 ColorOS 17 相册编辑保存路径提供 Small/Medium/Large/Original 与 Custom 长边像素，质量 Lowest→Best 五档，面板显示 Estimated file size；适合发群聊压体积或打印前保画质。',
  note: '导出前看见体积，比事后发现文件过大更符合分享场景。自有相册做「保存/分享前调尺寸」应默认显示预估体积，并记住用户上次档位。',
  source: { kind: 'update', label: '系统更新 · OPPO 相册', href: 'updates/oppo-photos.html', url: 'https://www.fonearena.com/blog/497429/oppo-coloros-17-november-update-features.html' }
},
{
  name: 'ColorOS 17 Photos：本地/云端可勾选删除',
  product: 'gallery',
  brands: ['oppo'],
  phones: ['oppofindx10', 'opporeno17'],
  desc: '删除确认可勾选 Also delete from the cloud；不勾则清本地留云端。Recently deleted：已备份 60 天、未备份 30 天，写在对话框正文。',
  note: '「腾空间但不丢云备份」是相册删除的高频纠结。确认框必须把本地/云后果写死，并标明回收站天数，否则用户会以为照片没了。',
  source: { kind: 'update', label: '系统更新 · OPPO 相册', href: 'updates/oppo-photos.html', url: 'https://gadgets.beebom.com/news/coloros-17-november-2026-update-features-eligible-devices' }
},
{
  name: 'Google Play System：Wallet CVV 自动填充 + Quick Share 预览',
  product: 'labs',
  brands: ['google'],
  desc: 'Play services v26.46：Quick Share 接收 YouTube 链接前展示 URI 预览；Wallet 在屏锁认证后可于卡片验证屏自动填充 CVV/CVC。Play Store v54.2 增加年龄范围应用级分享控制与 Play Achievements。',
  note: '系统级支付与分享能力往往藏在「看不懂的 Play 服务更新」里。自有产品若做卡包/快传，预览与二次认证要成对出现，changelog 也要用人话写清。',
  source: { kind: 'update', label: '系统更新 · Google Play System', href: 'updates/google-play-system.html', url: 'https://9to5google.com/2026/11/23/november-2026-google-system-updates/' }
},

{
  name: 'ColorOS 17 一站式 AI 笔记与 AI 闪记',
  product: 'notes',
  brands: ['oppo'],
  desc: 'ColorOS 17 的 AI 笔记支持写作、录音、拍照扫描、视频链接导入，能生成结构化速览图并导出多种格式；一键闪记新增取件码、联系人信息与演唱会抢票时间（取餐码功能累计使用超 10 亿次），小布建议覆盖 700+ 生活场景做主动提醒。',
  note: 'AI 笔记真正的差异化是「收集—整理—导出」闭环，而不是单条记录多好看。一键闪记把取餐码/取件码这类「用完就找不到的信息」做成系统级入口，是使用频次极高的小功能——自有产品做备忘录时，这类高频碎片信息值得单独开一类。',
  source: { kind: 'update', label: '系统更新 · ColorOS 17', href: 'updates/oppo-coloros17.html', url: 'https://www.toutiao.com/a7705014241836859940' }
},
{
  name: 'ColorOS 17 小窗自由缩放 + 一次性权限授权',
  product: 'labs',
  brands: ['oppo'],
  desc: 'ColorOS 17 小窗模式支持拖拽四角任意缩放、贴边后折叠成小气泡不遮挡主屏，侧边手势可自定义打开指定 App/扫一扫/录音；权限新增「一次性授权」（退出 App 后自动收回），隐私替身从通讯录/相册扩展到短信与日程。',
  note: '小窗自由缩放解决的是「边看边聊」场景里尺寸不合适的老问题，贴边气泡是让小窗真正「不打扰」的关键。一次性授权则是权限管理里少见的实用增量——对陌生 App 只给一次权限，比复杂的权限说明更能保护用户。',
  source: { kind: 'update', label: '系统更新 · ColorOS 17', href: 'updates/oppo-coloros17.html', url: 'https://m.toutiao.com/article/7708430119357923883' }
}

,
{
  name: 'Google Photos：Video Maker 全球节拍成片',
  product: 'gallery',
  brands: ['google'],
  desc: 'December Android Drop（2026-12-01）：Google Photos Create → Video maker 全球可用。选时刻、模板与配乐后，系统按拍子自动剪辑；可从网格多选素材再进入。需 Google 账号与网络，输入素材须已备份。',
  note: '「给模板灵感」和「我已有素材」两条入口都要有。自有相册做一键成片时，默认显示预估成片效果并记住上次模板/配乐，比只丢一个导出按钮更完整。',
  source: { kind: 'update', label: '系统更新 · Google Photos', href: 'updates/google-photos.html', url: 'https://blog.google/products-and-platforms/products/photos/google-photos-video-maker/' }
},
{
  name: 'Google Photos：相册内 Tap to Share 碰一碰发图',
  product: 'gallery',
  brands: ['google'],
  desc: '在 Google Photos 打开图片后，可与兼容 Android 机重叠机顶直接发送，无需翻分享菜单。需 Android 17+、蓝牙/Wi-Fi/NFC；Work Profile 不可用；名单含小米/OPPO/Motorola 等并持续扩展。',
  note: '当面分享的关键是进厂商支持列表，并与系统 Quick Share 开关同一设置页。自有快传若做相册深链，应写清机型条件与托管账号限制。',
  source: { kind: 'update', label: '系统更新 · Google Photos', href: 'updates/google-photos.html', url: 'https://blog.google/products-and-platforms/platforms/android/android-drop-december-2026/' }
},
{
  name: 'Google Play System：Wallet NFC A/B/F（QUICPay / iD）',
  product: 'labs',
  brands: ['google'],
  desc: 'Play services v26.47（2026-11-30）：Wallet 发卡加强 NFC 卡类型 A/B 与 F，举例 QUICPay 与 iD（日本非接触支付）。同批含网页预交付 onboarding 与账号管理稳定性；v26.48 有版本号但 RN 未公开功能说明。',
  note: '支付能力藏在 Play 服务更新里时，changelog 要用地区语言写清「能加哪类卡」。自有钱包若做交通/e-Money，发卡流程图和活跃卡切换要成对交付。',
  source: { kind: 'update', label: '系统更新 · Google Play System', href: 'updates/google-play-system.html', url: 'https://support.google.com/product-documentation/answer/14343500?hl=en' }
},

{
  name: '小米 18：徕卡双 2 亿 + 传奇一瞬',
  product: 'gallery',
  brands: ['xiaomi'],
  phones: ['mi18'],
  desc: '小米 18（2026-12-10）标准版下放 Pro 级影像：徕卡 2 亿大底主摄 + 2 亿大底潜望，配合「传奇一瞬」大模型影像与云端增强人像。',
  note: '标准版影像对齐 Pro 是数字系列错峰策略的关键卖点。自有中端旗舰若强调「同级影像」，需把样张与算法入口写进发布会主视觉，而不是只列参数。',
  source: { kind: 'launch', label: '发布会 · 小米 18', href: 'reports/mi18.html', url: 'https://www.mi.com/' }
},
{
  name: '小米 18：7250mAh 硅碳续航',
  product: 'labs',
  brands: ['xiaomi'],
  phones: ['mi18'],
  desc: '6.4″ 直屏机身内塞入 7250mAh 高硅碳电池，发布会与官网强调续航可视化与散热结构。',
  note: '小屏旗舰的续航叙事要同时给「容量数字」和「机身解剖图」。自有产品做续航卖点时，避免只报 mAh 不展示空间分配。',
  source: { kind: 'launch', label: '发布会 · 小米 18', href: 'reports/mi18.html', url: 'https://finance.sina.com.cn/tech/mobile/n/n/2026-12-10/doc-inkcsifz3654796.shtml' }
},
{
  name: 'Pura X Max 全球：双宽折叠 + AI Pose',
  product: 'gallery',
  brands: ['huawei'],
  phones: ['pura-x-max-global'],
  desc: '伊斯坦布尔全球发布：√2:1 双宽折叠形态、潜望长焦与可调光圈主摄，外加双屏 AI Pose 姿势灵感。海外跑 EMUI 16 / AppGallery。',
  note: '阔折叠出海的差异化不只在比例，还在「折叠态/展开态」各自的影像引导。自有折叠机影像助手应按形态分流交互。',
  source: { kind: 'launch', label: '发布会 · Pura X Max 全球', href: 'reports/pura-x-max-global.html', url: 'https://consumer.huawei.com/en/press/events/2026/huawei-innovative-product-launch-december-10/' }
},
{
  name: 'iQOO 16 马来西亚：双芯游戏续航',
  product: 'labs',
  brands: ['iqoo'],
  phones: ['iqoo16-malaysia'],
  desc: '马来西亚首发窗口：iQOO 16（骁龙 8 Elite Extreme Gen 6 + 约 8300mAh）与 16s（8s Gen 4 + 7650mAh）同场，OriginOS 7 / Gemini Nano 海外口径。',
  note: '海外首发要把「国行已有型号」和「本地新型号」拆开讲清价格带。自有出海发布会应用本地货币与渠道写进第一屏。',
  source: { kind: 'launch', label: '发布会 · iQOO 16 马来西亚', href: 'reports/iqoo16-malaysia.html', url: 'https://www.globenewswire.com/news-release/2026/12/08/3416993/0/en/iqoo-unveils-the-iqoo-16-and-16s-bringing-desktop-level-multitasking-and-next-gen-performance-to-the-mobile-era.html' }
},
{
  name: 'Google Play System v26.48：Photos 内 Tap to Share',
  product: 'gallery',
  brands: ['google'],
  desc: 'Play services v26.48（2026-12-07）：可在 Google Photos 内直接双机轻碰传图/视频；同批多账号 Sign-in with ease、Wallet ToS/NFC tokenize、Play Store v54.4 AI 功能对比预览。',
  note: '系统服务更新要把「用户能摸到的入口」写进人话 changelog。自有快传若挂进相册，应与系统开关同一设置页。',
  source: { kind: 'update', label: '系统更新 · Google Play System v26.48', href: 'updates/google-play-system-2648.html', url: 'https://support.google.com/product-documentation/answer/14343500?hl=en' }
},
{
  name: 'Samsung Voice Recorder：Scheduled Recordings（隐藏）',
  product: 'recorder',
  brands: ['samsung'],
  desc: 'Voice Recorder v21.5.95.53（Galaxy Store，2026-12-07）包内含定时开录：周重复、日历事件联动、提前提醒、最长 10 小时；Auto transcribe 限 3 小时。能力或仍隐藏，未确认全量开放。',
  note: '「进包但未露出」要在报告里写明，避免当成已推功能。自有录音机做定时录时，权限（闹钟/麦克风占用）失败态要提前设计。',
  source: { kind: 'update', label: '系统更新 · Samsung Voice Recorder', href: 'updates/samsung-voice-recorder-215953.html', url: 'https://samupdater.com/samsung-voice-recorder-21-5-95-53-one-ui-9-5-scheduled-recordings/' }
}

]
};
