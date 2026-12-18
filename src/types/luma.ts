export type HeroCardPosition =
  | 'top-center'
  | 'top-left'
  | 'mid-left-outer'
  | 'mid-left-inner'
  | 'bottom-left-outer'
  | 'bottom-left-inner'
  | 'top-right'
  | 'mid-right-outer'
  | 'mid-right-inner'
  | 'bottom-right'
  | 'bottom-center-right';

export interface HeroCardItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  position: HeroCardPosition;
  rotation: number;
  fadeBottom?: boolean;
}

export interface PopularEventItem {
  id: string;
  title: string;
  dateText: string;
  location: string;
  host: string;
  category: string;
  image: string;
  description: string;
  attendees: number;
}

export interface MajorEventItem {
  id: string;
  title: string;
  dateRange: string;
  city: string;
  logo: string;
  description: string;
}

export interface CommunityItem {
  id: string;
  name: string;
  description: string;
  members: string;
  logo: string;
}

export type CategoryId =
  | 'family'
  | 'books'
  | 'games'
  | 'tech'
  | 'food'
  | 'ai'
  | 'running'
  | 'arts'
  | 'climate'
  | 'fitness'
  | 'wellness'
  | 'crypto';

export interface CategoryItem {
  id: CategoryId;
  name: string;
  accentColor: string;
  glowStart: string;
  eventCount: string;
}

export type ContinentKey =
  | 'asia-pacific'
  | 'europe'
  | 'africa'
  | 'north-america'
  | 'south-america';

export interface CityOption {
  id: string;
  name: string;
  continent: ContinentKey;
  badgeColor: string;
  landmarkType: 'tower' | 'temple' | 'arch' | 'skyline' | 'dome' | 'bridge';
}
