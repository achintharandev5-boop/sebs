// CSS defines the values and responsive ranges in app/globals.css.
export const colors = {
  black: 'var(--enterprise-black)',
  white: 'var(--enterprise-white)',
  accent: 'var(--enterprise-accent)',
  purple: 'var(--enterprise-purple)',
  secondaryBackground: 'var(--enterprise-secondary)',
  darkSurface: 'var(--enterprise-dark)',
  elevatedSurface: 'var(--enterprise-elevated)',
  secondaryText: 'var(--enterprise-muted)',
  mutedText: 'var(--enterprise-subtle)',
  border: 'var(--enterprise-border)',
  purpleBorder: 'var(--enterprise-purple-border)',
} as const;

export const typography = {
  font: 'var(--body-font)',
  hero: 'var(--type-hero)',
  section: 'var(--type-section)',
  card: 'var(--type-card)',
  body: 'var(--type-body)',
  small: 'var(--type-small)',
  label: 'var(--type-label)',
  button: 'var(--type-button)',
  navigation: 'var(--type-nav)',
} as const;

export const spacing = {
  container: 'var(--enterprise-container)',
  gutter: 'var(--enterprise-gutter)',
  section: 'var(--section-space)',
  cardPadding: 'var(--card-padding)',
  cardGap: 'var(--card-gap)',
} as const;

export const radius = {
  card: 'var(--card-radius)',
  pill: 'var(--button-radius)',
} as const;
