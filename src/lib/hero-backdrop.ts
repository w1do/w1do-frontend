export interface HeroBackdropSlide {
    video: string;
    mobileVideo?: string;
    poster: string;
    mobilePoster?: string;
}

export const HERO_BACKDROP: HeroBackdropSlide[] = ["flow", "network", "core"].map((name) => ({
    video: `/videos/hero/${name}.mp4`,
    mobileVideo: `/videos/hero/${name}-mobile.mp4`,
    poster: `/videos/hero/${name}.webp`,
    mobilePoster: name === "flow" ? "/videos/hero/flow-mobile.webp" : undefined,
}));
