/**
 * file: zh-CN.ts
 * description: 简体中文词条表 — 全局全维度双语覆盖的默认语种
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [config],[i18n],[locale],[zh-CN]
 *
 * brief: 提供 SoundWave 全部可见文案的中文翻译。
 *
 * details: 键路径与 en.ts 严格一一对应，缺失键由引擎回退至 fallbackLocale。
 *          覆盖范围：导航、搜索、首页、播放条、认证、关于、社交与无障碍标签。
 *
 * dependencies: @yyc3/i18n-core
 * exports: zhCN
 * notes: 新增界面文案时必须同步补充 en.ts，避免双语维度不对齐。
 */
import type { TranslationMap } from "@yyc3/i18n-core"

export const zhCN: TranslationMap = {
  brand: {
    name: "SoundWave",
    tagline: "连接世界的音乐力量",
    community: "YYC³ 音乐社区",
  },
  nav: {
    home: "首页",
    about: "关于",
    playlists: "歌单",
    favorites: "收藏",
    profile: "个人主页",
    settings: "设置",
    recentlyPlayed: "最近播放",
    login: "登录",
    signUp: "注册",
    language: "语言",
    switchToChinese: "切换为简体中文",
    switchToEnglish: "Switch to English",
  },
  header: {
    searchPlaceholder: "搜索歌曲、艺人、专辑…",
    searchLabel: "搜索歌曲、艺人、专辑",
    notifications: "通知",
    userMenu: "打开用户菜单",
    userName: "John Doe",
    userTier: "高级会员",
  },
  home: {
    heroTitle: "欢迎来到 SoundWave",
    heroDescription: "在精选歌单与个性化推荐中，发现你的下一首心动之曲。",
    heroCta: "开始聆听",
    featuredAlbums: "精选专辑",
    popularPlaylists: "热门歌单",
    albumPlayLabel: "播放专辑 {title} — {artist}",
    playlistLikeLabel: "收藏歌单 {title}",
    playlistMoreLabel: "{title} 的更多选项",
    albumAlt: "专辑封面 {title}",
  },
  player: {
    currentTrack: "当前曲目",
    trackTitle: "Neon Dreams",
    trackArtist: "Electronic Vibes",
    play: "播放",
    pause: "暂停",
    previous: "上一首",
    next: "下一首",
    shuffle: "随机播放",
    repeat: "循环播放",
    favorite: "收藏",
    unfavorite: "取消收藏",
    volume: "音量",
    progress: "播放进度",
    elapsed: "已播放时长",
    duration: "总时长",
  },
  auth: {
    loginTitle: "欢迎回来",
    loginSubtitle: "登录以继续你的音乐之旅",
    registerTitle: "加入 SoundWave",
    registerSubtitle: "创建账号，开启你的音乐之旅",
    email: "邮箱地址",
    emailPlaceholder: "请输入邮箱",
    password: "密码",
    passwordPlaceholder: "请输入密码",
    name: "姓名",
    namePlaceholder: "请输入姓名",
    registerPasswordPlaceholder: "设置密码",
    signIn: "登录",
    createAccount: "创建账号",
    orContinueWith: "或使用以下方式继续",
    google: "Google",
    apple: "Apple",
    noAccount: "还没有账号？",
    signUpHere: "立即注册",
    hasAccount: "已有账号？",
    signInHere: "去登录",
  },
  about: {
    heroTitle: "关于 SoundWave",
    heroDescription: "重新定义数字时代发现、分享与体验音乐的方式。",
    startJourney: "开启旅程",
    joinCommunity: "加入社区",
    missionTitle: "我们的使命",
    missionBody:
      "在 SoundWave，我们相信音乐是连接彼此的通用语言。我们的使命是打造一个平台，让音乐人与听众能够共同发现、分享并感受音乐的力量。",
    featureLibraryTitle: "海量音乐曲库",
    featureLibraryDesc: "跨越所有流派与年代，数百万首歌曲触手可及。",
    featurePersonalizedTitle: "个性化体验",
    featurePersonalizedDesc: "基于你的口味，由 AI 驱动的推荐算法。",
    featureSocialTitle: "社交发现",
    featureSocialDesc: "与好友连接，共同发现新的音乐。",
    featureQualityTitle: "高品质音频",
    featureQualityDesc: "无损音频流媒体，清澈通透的听感。",
    statsUsers: "活跃用户",
    statsSongs: "可播放歌曲",
    statsArtists: "合作音乐人",
    footerTagline: "以音乐的力量连接世界",
    copyright: "© {year} SoundWave · 为每一个音乐爱好者而作",
    socialTwitter: "Twitter",
    socialInstagram: "Instagram",
    socialFacebook: "Facebook",
    socialGithub: "GitHub",
  },
  content: {
    albumNeonNights: "Neon Nights",
    albumNeonNightsArtist: "Synthwave Master",
    albumCyberDreams: "Cyber Dreams",
    albumCyberDreamsArtist: "Digital Vibes",
    albumElectricPulse: "Electric Pulse",
    albumElectricPulseArtist: "Neon Collective",
    albumFutureBass: "Future Bass",
    albumFutureBassArtist: "Cosmic Sounds",
    albumRetroWave: "Retro Wave",
    albumRetroWaveArtist: "Analog Dreams",
    albumDigitalHorizon: "Digital Horizon",
    albumDigitalHorizonArtist: "Tech Beats",
    playlistTopHits: "今日热播",
    playlistChillElectronic: "电子轻音",
    playlistWorkoutEnergy: "燃脂能量",
    playlistLateNightVibes: "深夜氛围",
    playlistCount: "{count} 首歌曲",
    recentlySynthwave: "Synthwave 合集",
    recentlyChill: "Chill Beats",
    recentlyElectronic: "Electronic Dreams",
    trackSevilla: "Sevilla Nights",
    trackSevillaArtist: "Lepidoptera",
    trackEpoq: "Epoq Bells",
    trackEpoqArtist: "Codeskulptor Sessions",
  },
  a11y: {
    albumCover: "专辑封面",
    currentTrackCover: "当前曲目封面",
    errorImage: "图片加载失败",
    skipToContent: "跳到主要内容",
  },
  placeholder: {
    playlistsTitle: "歌单",
    playlistsDesc: "歌单模块正在建设中，将支持自定义歌单与智能合集。",
    favoritesTitle: "收藏",
    favoritesDesc: "收藏模块正在建设中，将同步登录态与跨端收藏记录。",
    profileTitle: "个人主页",
    profileDesc: "个人主页正在建设中，将展示收听统计与偏好画像。",
    settingsTitle: "设置",
    settingsDesc: "设置模块正在建设中，将提供播放、通知与隐私偏好配置。",
  },
}
