export interface Player {
  id: string;
  name: string;
  team: string;
  position: string;
  jerseyNumber: string;
  reason: string;
  image?: string;
}

export interface Ballpark {
  id: string;
  name: string;
  team: string;
  location: string;
  image: string;
}
