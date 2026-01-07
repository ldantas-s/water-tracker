const WATER_GOAL_KEY = "water-goal";
const WATER_GOAL_HISTORY_KEY = "water-goal-history";
const YOUR_WATER_BOTTLE_HISTORY_KEY = "your-water-bottle";

const Storage = {
  get: (key: string) => localStorage.getItem(key),
  set: <T>(key: string, data: T) =>
    localStorage.setItem(key, JSON.stringify(data)),
  clearAll: () => localStorage.clear(),
};

export class WaterStorage {
  static getWaterGoal(): number {
    const goal = Storage?.get(WATER_GOAL_KEY);
    return goal ? parseInt(goal) : 2000;
  }
  static getWaterGoalHistory<T>(): T[] {
    const raw = Storage.get(WATER_GOAL_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  static setWaterGoalHistory<T>(data: T[]): void {
    Storage.set(WATER_GOAL_HISTORY_KEY, data);
  }
  static setWaterGoal(value: number): void {
    Storage.set(WATER_GOAL_KEY, value);
  }
  static getYourWaterBottle(): number {
    const goal = Storage?.get(YOUR_WATER_BOTTLE_HISTORY_KEY);
    return goal ? parseInt(goal) : 0;
  }
  static setYourWaterBottle(data: number): void {
    Storage.set(YOUR_WATER_BOTTLE_HISTORY_KEY, data);
  }
  static clearAll(): void {
    Storage.clearAll();
  }
}
