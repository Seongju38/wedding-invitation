export type Stage = "closed" | "opening" | "open";

export type CopyHandler = (text: string, message?: string) => Promise<void>;

export interface Contact {
  role: string;
  name: string;
  phone: string;
}

export interface Account {
  role: string;
  name: string;
  bank: string;
  number: string;
}

export interface WeddingConfig {
  groom: string;
  bride: string;
  initials: string;

  date: string;
  time: string;

  venue: string;
  hall: string;
  address: string;

  location: WeddingLocation;

  groomParents: string[];
  brideParents: string[];

  greeting: string[];

  heroPhoto: string;
  endingPhoto: string;
  gallery: string[];

  music: string;

  contacts: {
    groom: Contact[];
    bride: Contact[];
  };

  accounts: {
    groom: Account[];
    bride: Account[];
  };

  transport: {
    subway: string;
    bus: string;
    parking: string;
  };

  share: WeddingShareConfig;
}

export interface WeddingLocation {
  latitude: number;
  longitude: number;
  level: number;
}

export interface WeddingShareConfig {
  title: string;
  description: string;

  image: string;

  imageWidth?: number;
  imageHeight?: number;

  buttonTitle: string;
}
