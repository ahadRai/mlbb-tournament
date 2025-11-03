export interface Player {
  id: string;
  name: string;
  points?: number;
}

export interface Match {
  id: string;
  player1: Player;
  player2: Player;
  score1: number;
  score2: number;
  winner?: Player;
}

export interface Tournament {
  id?: string; // ✅ optional for new tournaments
  name: string;
  type: "1v1" | "group";
  players: Player[];
  matches: Match[];
}
