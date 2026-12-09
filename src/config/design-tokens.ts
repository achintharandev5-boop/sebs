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
    poppins: 'var(--font-poppins), Poppins, sans-serif',
    display: 'var(--font-poppins), Poppins, sans-serif',
    body: 'var(--font-poppins), Poppins, sans-serif',
  },
  sizes: {
    heroDesktop: 'clamp(64px, 8vw, 88px)',
    heroTablet: 'clamp(44px, 7vw, 64px)',
    heroMobile: 'clamp(34px, 9vw, 44px)',
    sectionDesktop: 'clamp(40px, 5vw, 56px)',
    sectionMobile: 'clamp(28px, 6vw, 36px)',
    componentDesktop: '28px',
    componentMobile: '24px',
    body: '18px',
    bodyMobile: '16px',
    bodyCompact: '15px',
    navigation: '14px',
    button: '15px',
    sectionLabel: '12px',
    heroDescription: '18px',
    heroDescriptionMobile: '16px',
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    hero: 1.1,
    section: 1.15,
    component: 1.3,
    body: 1.6,
    navigation: 1.4,
  },
  letterSpacings: {
    normal: 'normal',
    tight: '-0.02em',
    tightest: '-0.03em',
    sectionLabel: '0.08em',
    navigation: 'normal',
  },
} as const;

export const spacing = {
  container: {
    max: '1440px',
    largeDesktopPadding: '80px',
    desktopPadding: '64px',
    tabletPadding: '32px',
    mobilePadding: '24px',
    smallMobilePadding: '20px',
  },
  section: {
    desktop: '128px',
    tablet: '88px',
    mobile: '64px',
  },
  hero: {
    paddingBottom: '48px',
    compactPadding: '32px',
    desktopTopPadding: '120px',
    mobileTopPadding: '84px',
  },
  button: {
    minimumHeight: '48px',
    horizontalPadding: '28px',
    borderRadius: '999px',
  },
} as const;

export const radius = {
  small: '8px',
  standard: '12px',
  large: '16px',
  xl: '24px',
  pill: '999px',
} as const;

export const breakpoints = {
  mobile: '810px',
  tablet: '1200px',
  compactHero: '1024px',
  wide: '1616px',
} as const;

export const animation = {
  durations: {
    fast: 0.3,
    normal: 0.6,
    slow: 0.8,
  },
  easing: {
    reveal: 'cubic-bezier(0.16, 1, 0.3, 1)',
    magnetic: 'cubic-bezier(0.23, 1, 0.32, 1)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;
