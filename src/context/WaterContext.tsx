import { formatDate } from "../utils/formatDate";
import { WaterStorage } from "../storage/WaterStorage";
import type { WaterContextType, WaterEntry } from "../types/Water.type";
import { generateId } from "../utils/generateID";

import { createContext, useContext, useEffect, useState } from "react";

const WaterContext = createContext<WaterContextType | null>(null);

const todayKey = () => formatDate(new Date()).replaceAll("/", "-");

export function WaterProvider({ children }: { children: React.ReactNode }) {
  const waterStorage = WaterStorage;
  const [yourBottle, setYourBottle] = useState(0);
  const [goal, setGoal] = useState(2000);
  const [history, setHistoryState] = useState<WaterEntry[]>([]);

  const current = history.find((h) => h.date === todayKey())?.amount ?? 0;

  const addWater = (ml: number) => {
    const updated = [...history];
    const index = updated.findIndex((h) => h.date === todayKey());

    if (index >= 0) {
      updated[index].amount += ml;
    } else {
      updated.push({ id: generateId(), date: todayKey(), amount: ml });
    }

    setHistoryState(updated);
    waterStorage.setWaterGoalHistory(updated);
  };

  const updateGoal = (value: number) => {
    setGoal(value);
    waterStorage.setWaterGoal(value);
  };
  const updateYourBottle = (value: number) => {
    setYourBottle(value);
    waterStorage.setYourWaterBottle(value);
  };

  const clearData = () => {
    setHistoryState([]);
    waterStorage.clearAll();
  };

  useEffect(() => {
    setGoal(waterStorage.getWaterGoal());
    setYourBottle(waterStorage.getYourWaterBottle());
    setHistoryState(waterStorage.getWaterGoalHistory());
  }, []);

  return (
    <WaterContext.Provider
      value={{
        goal,
        history,
        current,
        yourBottle,
        addWater,
        updateGoal,
        updateYourBottle,
        clearData,
      }}
    >
      {children}
    </WaterContext.Provider>
  );
}

export const useWater = () => {
  const ctx = useContext(WaterContext);
  if (!ctx) {
    throw new Error("useWater must be used inside WaterProvider");
  }
  return ctx;
};
