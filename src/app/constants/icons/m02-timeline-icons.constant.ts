import {
  ChurchIcon,
  DrinkIcon,
  FireworksIcon,
  MusicNote01Icon,
  SpoonAndForkIcon,
  Time04Icon,
} from '@hugeicons/core-free-icons';

export const MODEL_02_TIMELINE_ICON_KEYS = [
  'church',
  'cocktail',
  'fireworks',
  'dinner',
  'party',
  'clock',
] as const;

export type Model02TimelineIcon = (typeof MODEL_02_TIMELINE_ICON_KEYS)[number];

export const MODEL_02_TIMELINE_ICONS: Record<Model02TimelineIcon, typeof ChurchIcon> = {
  church: ChurchIcon,
  cocktail: DrinkIcon,
  fireworks: FireworksIcon,
  dinner: SpoonAndForkIcon,
  party: MusicNote01Icon,
  clock: Time04Icon,
};
