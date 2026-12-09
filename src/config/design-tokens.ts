export const colors = {
  black: '#000000',
  electricBlue: '#2563FF',
  deepBlue: '#1744C9',
  nearBlackNavy: '#050B19',
  lightBlueWhite: '#EEF3FF',
  white: '#FFFFFF',
  darkGrey: '#111111',
  background: '#000000',
  surface: '#111111',
  primaryText: '#FFFFFF',
  secondaryText: '#FFFFFF',
} as const;

export const typography = {
  fonts: {
    anton: 'var(--font-anton), sans-serif',
    barlowCondensed: 'var(--font-barlow-condensed), sans-serif',
    oswald: 'var(--font-oswald), sans-serif',
    display: 'var(--font-barlow-condensed), sans-serif',
    body: 'var(--font-inter), Inter, sans-serif',
  },
  sizes: {
    heroDesktop: '108px',
    heroTablet: '96px',
    heroCompact: '74px',
    sectionDesktop: '88px',
    sectionCompact: '52px',
    projectDesktop: '36px',
    projectCompact: '26px',
    navigationDesktop: '13px',
    navigationMobile: '13px',
    body: '17px',
    bodyCompact: '15px',
    heroDescription: '17px',
    heroDescriptionCompact: '15px',
  },
  lineHeights: {
    hero: 0.9,
    navigationMobile: 0.92,
    body: 1.2,
  },
  letterSpacings: {
    normal: 'normal',
    navigation: '0.78px',
    cta: '0.52px',
  },
} as const;

export const spacing = {
  container: {
    max: '1920px',
    desktopPadding: '44px',
    mobilePadding: '20px',
  },
  section: {
    desktopPadding: '128px',
    mobilePadding: '72px',
  },
  hero: {
    paddingBottom: '48px',
    compactPadding: '32px',
    desktopTopPadding: '120px',
    mobileTopPadding: '84px',
    minimumHeight: '844px',
  },
  button: {
    minimumHeight: '44px',
    horizontalPadding: '22px',
    borderRadius: '999px',
  },
} as const;

export const breakpoints = {
  mobile: '810px',
  tablet: '1200px',
  compactHero: '1024px',
  wide: '1616px',
} as const;

export const animation = {
  durations: {
    normal: 0.8,
  },
  easing: {
    reveal: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;
