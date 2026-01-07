export type WaterEntry = {
  id: string;
  date: string; // yyyy-mm-dd
  amount: number; // total em ml
};

export type StorageShape = {
  goal: number; // meta fixa
  history: WaterEntry[];
};

export type WaterContextType = {
  goal: number;
  history: WaterEntry[];
  current: number;
  yourBottle: number;
  addWater: (ml: number) => void;
  updateGoal: (goal: number) => void;
  updateYourBottle: (value: number) => void;
  clearData: () => void;
};
