/**
 * file: en.ts
 * description: 英文词条表 — 全局全维度双语覆盖的副语种
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [config],[i18n],[locale],[en]
 *
 * brief: 提供 SoundWave 全部可见文案的英文翻译。
 *
 * details: 键路径与 zh-CN.ts 严格一一对应，缺失键由引擎回退至 fallbackLocale。
 *          覆盖范围：导航、搜索、首页、播放条、认证、关于、社交与无障碍标签。
 *
 * dependencies: @yyc3/i18n-core
 * exports: en
 * notes: 与 zh-CN.ts 保持结构同步，任何一侧新增键必须同步另一侧。
 */
import type { TranslationMap } from "@yyc3/i18n-core"

export const en: TranslationMap = {
  brand: {
    name: "SoundWave",
    tagline: "Connecting the world through the power of music",
    community: "YYC³ Music Community",
  },
  nav: {
    home: "Home",
    about: "About",
    playlists: "Playlists",
    favorites: "Favorites",
    profile: "Profile",
    settings: "Settings",
    recentlyPlayed: "Recently Played",
    login: "Login",
    signUp: "Sign Up",
    language: "Language",
    switchToChinese: "切换为简体中文",
    switchToEnglish: "Switch to English",
  },
  header: {
    searchPlaceholder: "Search for songs, artists, albums...",
    searchLabel: "Search for songs, artists, albums",
    notifications: "Notifications",
    userMenu: "Open user menu",
    userName: "John Doe",
    userTier: "Premium User",
  },
  home: {
    heroTitle: "Welcome to SoundWave",
    heroDescription:
      "Discover your next favorite song with our curated playlists and personalized recommendations.",
    heroCta: "Start Listening",
    featuredAlbums: "Featured Albums",
    popularPlaylists: "Popular Playlists",
    albumPlayLabel: "Play album {title} by {artist}",
    playlistLikeLabel: "Add {title} to favorites",
    playlistMoreLabel: "More options for {title}",
    albumAlt: "Album cover for {title}",
  },
  player: {
    currentTrack: "Current track",
    trackTitle: "Neon Dreams",
    trackArtist: "Electronic Vibes",
    play: "Play",
    pause: "Pause",
    previous: "Previous track",
    next: "Next track",
    shuffle: "Shuffle",
    repeat: "Repeat",
    favorite: "Add to favorites",
    unfavorite: "Remove from favorites",
    volume: "Volume",
    progress: "Playback progress",
    elapsed: "Elapsed time",
    duration: "Duration",
  },
  auth: {
    loginTitle: "Welcome Back",
    loginSubtitle: "Sign in to continue your musical journey",
    registerTitle: "Join SoundWave",
    registerSubtitle: "Create your account and start your musical journey",
    email: "Email Address",
    emailPlaceholder: "Enter your email",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    name: "Full Name",
    namePlaceholder: "Enter your full name",
    registerPasswordPlaceholder: "Create a password",
    signIn: "Sign In",
    createAccount: "Create Account",
    orContinueWith: "Or continue with",
    google: "Google",
    apple: "Apple",
    noAccount: "Don't have an account?",
    signUpHere: "Sign up here",
    hasAccount: "Already have an account?",
    signInHere: "Sign in here",
  },
  about: {
    heroTitle: "About SoundWave",
    heroDescription:
      "Revolutionizing how you discover, share, and experience music in the digital age.",
    startJourney: "Start Your Journey",
    joinCommunity: "Join the Community",
    missionTitle: "Our Mission",
    missionBody:
      "At SoundWave, we believe music is the universal language that connects us all. Our mission is to create a platform where artists and listeners can discover, share, and celebrate the power of music together.",
    featureLibraryTitle: "Endless Music Library",
    featureLibraryDesc: "Access millions of songs from every genre and era.",
    featurePersonalizedTitle: "Personalized Experience",
    featurePersonalizedDesc: "AI-powered recommendations based on your taste.",
    featureSocialTitle: "Social Discovery",
    featureSocialDesc: "Connect with friends and discover new music together.",
    featureQualityTitle: "High Quality Audio",
    featureQualityDesc: "Crystal clear sound with lossless audio streaming.",
    statsUsers: "Active Users",
    statsSongs: "Songs Available",
    statsArtists: "Artists Supported",
    footerTagline: "Connecting the world through the power of music.",
    copyright:
      "© {year} SoundWave. Made with love for music lovers everywhere.",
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
    playlistTopHits: "Today's Top Hits",
    playlistChillElectronic: "Chill Electronic",
    playlistWorkoutEnergy: "Workout Energy",
    playlistLateNightVibes: "Late Night Vibes",
    playlistCount: "{count} songs",
    recentlySynthwave: "Synthwave Collection",
    recentlyChill: "Chill Beats",
    recentlyElectronic: "Electronic Dreams",
    trackSevilla: "Sevilla Nights",
    trackSevillaArtist: "Lepidoptera",
    trackEpoq: "Epoq Bells",
    trackEpoqArtist: "Codeskulptor Sessions",
  },
  a11y: {
    albumCover: "Album cover",
    currentTrackCover: "Current track cover",
    errorImage: "Error loading image",
    skipToContent: "Skip to main content",
  },
  placeholder: {
    playlistsTitle: "Playlists",
    playlistsDesc:
      "The playlists module is under construction. Custom playlists and smart collections are on the way.",
    favoritesTitle: "Favorites",
    favoritesDesc:
      "The favorites module is under construction. It will sync with your account across every device.",
    profileTitle: "Profile",
    profileDesc:
      "The profile module is under construction. It will show your listening stats and taste profile.",
    settingsTitle: "Settings",
    settingsDesc:
      "The settings module is under construction. Playback, notification and privacy preferences are coming.",
  },
}
