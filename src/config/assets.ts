export type SceneId =
  | 'seed'
  | 'cell'
  | 'root'
  | 'phenopredict'
  | 'garuda'
  | 'sherlock'
  | 'signalrelay'
  | 'atoms'
  | 'rebirth';

export interface SceneMediaSpec {
  sceneId: SceneId;
  title: string;
  videoHigh: string | null;
  videoCompact: string | null;
  poster: string;
  aspectRatio: '16:9';
  focalDesktop: string;
  focalMobile: string;
  blendOpacity: number;
  mediaBlendMode: 'normal' | 'screen' | 'soft-light' | 'overlay' | 'lighten';
  playbackRate: number;
  scrollSpeedMod: boolean;
  sourceName: string;
  sourceUrl: string | null;
  license: string;
  caption: string;
}

export const SCENE_MEDIA_MANIFEST: Record<SceneId, SceneMediaSpec> = {
  seed: {
    sceneId: 'seed',
    title: 'HOME — Tactical Winter Battlefield',
    videoHigh: '/assets/videos/battle-snow-forest-720.mp4',
    videoCompact: '/assets/videos/battle-snow-forest-360.mp4',
    poster: '/assets/posters/battle-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '74% 38%',
    focalMobile: '68% 30%',
    blendOpacity: 0.42,
    mediaBlendMode: 'screen',
    playbackRate: 1.0,
    scrollSpeedMod: true,
    sourceName: 'Mixkit Stock Video + Bespoke Keyframe Art',
    sourceUrl: 'https://mixkit.co/free-stock-video/snow-falling-in-a-pine-forest-3352/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Snowstorm atmospheric layer paired with custom 16:9 tactical frontier key-art.',
  },
  cell: {
    sceneId: 'cell',
    title: 'ABOUT — Calm Atmospheric Mist',
    videoHigh: '/assets/videos/about-mist-forest-720.mp4',
    videoCompact: '/assets/videos/about-mist-forest-360.mp4',
    poster: '/assets/posters/about-mist-forest-thumb.jpg',
    aspectRatio: '16:9',
    focalDesktop: '50% 45%',
    focalMobile: '50% 45%',
    blendOpacity: 0.68,
    mediaBlendMode: 'normal',
    playbackRate: 0.85,
    scrollSpeedMod: false,
    sourceName: 'Mixkit Stock Video',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-tranquil-forest-amids-the-morning-mist-50867/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Tranquil mist-filled emerald canopy transition behind bio and education timeline.',
  },
  root: {
    sceneId: 'root',
    title: 'WORLDS ATLAS — Canopy Sunlight Portal',
    videoHigh: '/assets/videos/forest-sunbeams-720.mp4',
    videoCompact: '/assets/videos/forest-sunbeams-360.mp4',
    poster: '/assets/posters/forest-sunbeams-thumb.jpg',
    aspectRatio: '16:9',
    focalDesktop: '55% 42%',
    focalMobile: '50% 45%',
    blendOpacity: 0.72,
    mediaBlendMode: 'normal',
    playbackRate: 0.9,
    scrollSpeedMod: true,
    sourceName: 'Mixkit Stock Video',
    sourceUrl: 'https://mixkit.co/free-stock-video/rays-of-the-sun-passing-through-the-branches-of-a-51106/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Golden sun rays bridging personal identity into project worlds.',
  },
  phenopredict: {
    sceneId: 'phenopredict',
    title: 'PHENOPREDICT — Peaceful Living Forest',
    videoHigh: '/assets/videos/forest-sunlit-meadow-720.mp4',
    videoCompact: '/assets/videos/forest-sunlit-meadow-360.mp4',
    poster: '/assets/posters/forest-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '60% 48%',
    focalMobile: '54% 44%',
    blendOpacity: 0.48,
    mediaBlendMode: 'soft-light',
    playbackRate: 0.85,
    scrollSpeedMod: true,
    sourceName: 'Mixkit Stock Video + Bespoke Keyframe Art',
    sourceUrl: 'https://mixkit.co/free-stock-video/the-camera-slowly-slides-into-the-tranquil-forest-on-a-50847/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Sunlit meadow camera glide blended with enchanted flower-and-butterfly forest clearing.',
  },
  garuda: {
    sceneId: 'garuda',
    title: 'GARUDA — Mechanical Eagle Kingdom',
    videoHigh: '/assets/videos/garuda-eagle-gliding-720.mp4',
    videoCompact: '/assets/videos/garuda-eagle-gliding-360.mp4',
    poster: '/assets/posters/garuda-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '30% 42%',
    focalMobile: '36% 35%',
    blendOpacity: 0.3,
    mediaBlendMode: 'screen',
    playbackRate: 0.8,
    scrollSpeedMod: true,
    sourceName: 'Mixkit Stock Video + Bespoke Keyframe Art',
    sourceUrl: 'https://mixkit.co/free-stock-video/eagle-gliding-in-a-clear-sky-bottom-view-1706/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Soaring eagle sky motion graded into brushed steel, bronze, and gold eagle hall.',
  },
  sherlock: {
    sceneId: 'sherlock',
    title: 'AGENTIC SHERLOCK AI — Digital Forensics World',
    videoHigh: null,
    videoCompact: null,
    poster: '/assets/posters/sherlock-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '72% 48%',
    focalMobile: '65% 42%',
    blendOpacity: 1.0,
    mediaBlendMode: 'normal',
    playbackRate: 1.0,
    scrollSpeedMod: true,
    sourceName: 'Bespoke Forensics Keyframe Art + Interactive SVG/Canvas Reconstruction',
    sourceUrl: null,
    license: 'Original Project Media',
    caption: 'Midnight-blue forensics monolith chamber animated via holographic network & lens overlays.',
  },
  signalrelay: {
    sceneId: 'signalrelay',
    title: 'SIGNALRELAY — Futuristic Connected City',
    videoHigh: '/assets/videos/signalrelay-city-720.mp4',
    videoCompact: '/assets/videos/signalrelay-city-360.mp4',
    poster: '/assets/posters/city-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '34% 48%',
    focalMobile: '42% 45%',
    blendOpacity: 0.42,
    mediaBlendMode: 'screen',
    playbackRate: 0.9,
    scrollSpeedMod: true,
    sourceName: 'Mixkit Stock Video + Bespoke Keyframe Art',
    sourceUrl: 'https://mixkit.co/free-stock-video/aerial-view-of-the-glass-corporate-buildings-of-a-big-49845/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Aerial glass skyline combined with cyan communication spires and transit failovers.',
  },
  atoms: {
    sceneId: 'atoms',
    title: 'SKILLS — Technology Universe',
    videoHigh: '/assets/videos/skills-liquid-metal-720.mp4',
    videoCompact: '/assets/videos/skills-liquid-metal-360.mp4',
    poster: '/assets/posters/skills-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '70% 50%',
    focalMobile: '62% 46%',
    blendOpacity: 0.24,
    mediaBlendMode: 'lighten',
    playbackRate: 0.78,
    scrollSpeedMod: false,
    sourceName: 'Mixkit Stock Video + Bespoke Keyframe Art',
    sourceUrl: 'https://mixkit.co/free-stock-video/abstract-video-of-a-liquid-with-dark-ink-flowing-44818/',
    license: 'Mixkit Stock Video Free License (videoFree)',
    caption: 'Fluid liquid-metal wave motion over dark obsidian reflective atom stage.',
  },
  rebirth: {
    sceneId: 'rebirth',
    title: 'CONTACT — Calm Sunrise Finale',
    videoHigh: '/assets/videos/contact-ocean-sunrise-720.mp4',
    videoCompact: '/assets/videos/contact-ocean-sunrise-360.mp4',
    poster: '/assets/posters/contact-hero.jpg',
    aspectRatio: '16:9',
    focalDesktop: '52% 48%',
    focalMobile: '50% 45%',
    blendOpacity: 0.34,
    mediaBlendMode: 'soft-light',
    playbackRate: 0.85,
    scrollSpeedMod: false,
    sourceName: 'Coverr Free Stock Video + Bespoke Keyframe Art',
    sourceUrl: 'https://coverr.co/videos/sun-shining-over-the-ocean-2178',
    license: 'Coverr Free Stock Video License',
    caption: 'Golden horizon ocean reflections blended with serene rebirth sunrise poster and SANHITH particle bloom.',
  },
};

export interface AssetCreditEntry {
  assetName: string;
  localPath: string;
  scene: string;
  creator: string;
  sourceUrl: string | null;
  license: string;
}

export const ASSET_INVENTORY: readonly AssetCreditEntry[] = Object.values(SCENE_MEDIA_MANIFEST).map(
  (item) => ({
    assetName: item.title,
    localPath: item.videoHigh ?? item.poster,
    scene: item.title,
    creator: item.sourceName,
    sourceUrl: item.sourceUrl,
    license: item.license,
  })
);
