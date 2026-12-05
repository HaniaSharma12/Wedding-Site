export type KingdomTheme = 'lavender' | 'pink' | 'frozen' | 'garden';

export interface ThemeOption {
  id: KingdomTheme;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'lavender',
    name: 'Lavender Dream',
    subtitle: 'Pastel lilac, pearl & twilight',
    swatches: ['#DCC8F0', '#F6DCE8', '#8271A5'],
  },
  {
    id: 'pink',
    name: 'Pink Fairytale',
    subtitle: 'Blush peony, silk & rose gold',
    swatches: ['#F6DCE8', '#FFF8FB', '#9E627A'],
  },
  {
    id: 'frozen',
    name: 'Frozen Palace',
    subtitle: 'Sky crystal, frost & silver',
    swatches: ['#DCEBFA', '#F8FBFF', '#4A6185'],
  },
  {
    id: 'garden',
    name: 'Enchanted Garden',
    subtitle: 'Hydrangea cream, sage & rose',
    swatches: ['#DCE6DC', '#F6F1E6', '#3F5D4B'],
  },
];

export const WEDDING_DATE_DISPLAY = '17 January 2027';
export const COUPLE_NAMES = 'Ambreen & Shehzad';
// Asia/Karachi is permanently UTC+05:00 (no daylight saving time)
export const TARGET_WEDDING_TIMESTAMP = Date.parse('2027-01-17T00:00:00+05:00');
