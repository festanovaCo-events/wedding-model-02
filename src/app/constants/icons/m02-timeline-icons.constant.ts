import ChurchIcon from '@hugeicons/core-free-icons/ChurchIcon';
import DrinkIcon from '@hugeicons/core-free-icons/DrinkIcon';
import FireworksIcon from '@hugeicons/core-free-icons/FireworksIcon';
import MusicNote01Icon from '@hugeicons/core-free-icons/MusicNote01Icon';
import SpoonAndForkIcon from '@hugeicons/core-free-icons/SpoonAndForkIcon';
import Time04Icon from '@hugeicons/core-free-icons/Time04Icon';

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
