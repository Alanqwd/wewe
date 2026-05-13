export type State = {
  hp: number;
  mp: number;
  strength: number;
  agility: number;
  history: string[]; 
};

export type TrainPayload = {
  stat: "strength" | "agility";
  value: number;
};

export type Action =
| { type: "TAKE_DAMAGE"; payload?: number }
| { type: "HEAL"; payload?: number }
| { type: "TRAIN"; payload?: TrainPayload }
| { type: "RESET" }
| { type: "LEVEL_UP" }
| { type: "HISTORY"; payload?: string };
