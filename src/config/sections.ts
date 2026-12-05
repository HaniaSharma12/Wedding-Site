export interface SectionMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  group: 'Arrival' | 'Story & Keepsake' | 'Garden & Blessings' | 'Celebrations' | 'Memories';
  mapX?: number;
  mapY?: number;
  landmark?: string;
}

export const KINGDOM_SECTIONS: SectionMeta[] = [
  { id: 'welcome', number: '01', title: 'Magical Kingdom Welcome', shortTitle: 'Welcome', group: 'Arrival', mapX: 16, mapY: 24, landmark: 'Cloud Castle' },
  { id: 'portal', number: '02', title: 'Threshold of the Kingdom', shortTitle: 'Portal', group: 'Arrival', mapX: 31, mapY: 34, landmark: 'Rose Archway' },
  { id: 'couple', number: '03', title: 'Royal Couple Introduction', shortTitle: 'The Couple', group: 'Arrival' },
  { id: 'countdown', number: '04', title: 'Wedding Date Countdown', shortTitle: 'Countdown', group: 'Arrival', mapX: 46, mapY: 22, landmark: 'Pearl Clocktower' },
  { id: 'new-chapter', number: '05', title: 'A New Chapter Begins', shortTitle: 'New Chapter', group: 'Story & Keepsake' },
  { id: 'story', number: '06', title: 'Our Fairytale Story', shortTitle: 'Storybook', group: 'Story & Keepsake', mapX: 60, mapY: 36, landmark: 'Story Library' },
  { id: 'invitation', number: '07', title: 'Wedding Date Announcement Card', shortTitle: 'Date Card', group: 'Story & Keepsake', mapX: 74, mapY: 26, landmark: 'Royal Hall' },
  { id: 'garden', number: '08', title: 'The Enchanted Garden', shortTitle: 'Garden', group: 'Garden & Blessings', mapX: 25, mapY: 60, landmark: 'Hydrangea Walk' },
  { id: 'heart-wishes', number: '09', title: 'Wishes From the Heart', shortTitle: 'Heart Wishes', group: 'Garden & Blessings' },
  { id: 'dua', number: '10', title: 'Blessings and Islamic Dua', shortTitle: 'Islamic Dua', group: 'Garden & Blessings', mapX: 42, mapY: 56, landmark: 'Peace Sanctuary' },
  { id: 'gift-box', number: '11', title: 'Magical Gift Box', shortTitle: 'Gift Box', group: 'Celebrations', mapX: 54, mapY: 68, landmark: 'Keepsake Terrace' },
  { id: 'cake', number: '12', title: 'Interactive Wedding Cake', shortTitle: 'Wedding Cake', group: 'Celebrations', mapX: 68, mapY: 58, landmark: 'Rose Bakery' },
  { id: 'flowers', number: '13', title: 'Flower Wishes & Bouquet', shortTitle: 'Bouquet', group: 'Celebrations' },
  { id: 'lanterns', number: '14', title: 'Magical Wish Lanterns', shortTitle: 'Wish Lanterns', group: 'Celebrations', mapX: 82, mapY: 48, landmark: 'Lantern Lake' },
  { id: 'celebration', number: '15', title: 'Royal Celebration', shortTitle: 'Celebration', group: 'Memories', mapX: 76, mapY: 78, landmark: 'Grand Pavilion' },
  { id: 'greeting-card', number: '16', title: 'Personalized Congratulations Card', shortTitle: 'Greeting Card', group: 'Memories' },
  { id: 'gallery', number: '17', title: 'Fairytale Memories Gallery', shortTitle: 'Gallery', group: 'Memories', mapX: 34, mapY: 82, landmark: 'Conservatory' },
  { id: 'closing', number: '18', title: 'The Closing Chapter', shortTitle: 'Closing', group: 'Memories' },
];

export interface HiddenRelic {
  id: string;
  label: string;
  kind: 'star' | 'butterfly' | 'heart';
  sectionId: string;
  hint: string;
}

export const HIDDEN_RELICS: HiddenRelic[] = [
  { id: 'relic-couple-star', label: 'Star of Dawn', kind: 'star', sectionId: 'couple', hint: 'Glowing near the Royal Couple introduction' },
  { id: 'relic-story-butterfly', label: 'Velvet Butterfly', kind: 'butterfly', sectionId: 'story', hint: 'Resting beside the Fairytale Storybook' },
  { id: 'relic-garden-heart', label: 'Dewdrop Heart', kind: 'heart', sectionId: 'garden', hint: 'Hidden in the Enchanted Garden roses' },
  { id: 'relic-dua-star', label: 'Blessing Star', kind: 'star', sectionId: 'dua', hint: 'Shining softly near the Islamic Dua sanctuary' },
  { id: 'relic-cake-heart', label: 'Pearl Heart', kind: 'heart', sectionId: 'cake', hint: 'Tucked beside the Wedding Cake conservatory' },
  { id: 'relic-gallery-butterfly', label: 'Moonlight Butterfly', kind: 'butterfly', sectionId: 'gallery', hint: 'Fluttering near the Fairytale Gallery' },
];
