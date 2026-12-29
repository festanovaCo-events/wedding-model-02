export type ThemeName = 'hojas-navy' | 'hojas-forest';

export interface ThemePalette {
  primary: string;
  primaryDark: string;
  primarySoft: string;
  primaryLight: string;
  coupleSeparatorText: string;
  cardHeading: string;
  accent: string;
  heading: string;
  text: string;
  surface: string;
  surfaceAlt: string;
  muted: string;
  overlay: string;
  success: string;
  info: string;
  border: string;
}

export interface ThemeAssets {
  music: string;
}

export interface ThemeAnimations {
  heart: object;
  music: object;
}

export interface WeddingTheme {
  name: ThemeName;
  palette: ThemePalette;
  assets: ThemeAssets;
  animations: ThemeAnimations;
}
