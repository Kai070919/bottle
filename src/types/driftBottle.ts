export type BottleType = 'whisper' | 'confession' | 'blessing' | 'capsule' | 'dream';
export type BottleMood = 'peace' | 'sadness' | 'joy' | 'lost' | 'hope' | 'love';
export type Stationery = 'parchment' | 'ocean_breeze' | 'midnight_star' | 'sunset_glow' | 'minimal_white';
export type WaxSeal = 'anchor' | 'wave' | 'star' | 'heart' | 'feather' | 'moon';
export type OceanScene = 'day' | 'sunset' | 'night' | 'galaxy';

export interface CurrentZoneInfo {
  id: string;
  name: string;
  waterTemp: string;
  speed: string;
  description: string;
  color: string;
}

export interface BottleReply {
  id: string;
  sender: string;
  senderAvatar: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}

export interface BottleMessage {
  id: string;
  title: string;
  content: string;
  type: BottleType;
  mood: BottleMood;
  stationery: Stationery;
  waxSeal: WaxSeal;
  authorNickname: string;
  createdAt: string;
  currentZone: string;
  driftMiles: number;
  likesCount: number;
  replies: BottleReply[];
  isMine: boolean;
  bottleColor: string;
}

export interface BeachTreasure {
  id: string;
  name: string;
  category: '貝殼' | '海玻璃' | '幸運珍珠' | '星之石' | '遠方信箋';
  rarity: 'common' | 'rare' | 'legendary';
  icon: string;
  description: string;
  discoveredAt: string;
}

export interface OracleCard {
  id: number;
  title: string;
  quote: string;
  meaning: string;
  suggestedAction: string;
}
