import { useWater } from "../context/WaterContext";
import { useEffect, useState } from "react";

export const Settings = () => {
  const { yourBottle, goal, updateGoal, updateYourBottle, clearData } =
    useWater();
  const [inputData, setInputData] = useState({ goal, yourBottle });

  const saveChange = () => {
    updateGoal(Number(inputData.goal));
    updateYourBottle(Number(inputData.yourBottle));
  };

  const handleClear = () => {
    clearData();
  };
  const handleInputValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputData((state) => ({
      ...state,
      [event.target.name]: event.target.value,
    }));
  };

  useEffect(() => {
    setInputData({ goal, yourBottle });
  }, [goal, yourBottle]);

  return (
    <div className="w-screen flex flex-col bg-white dark:bg-black pt-24">
      <p className="text-2xl font-bold text-blue-600 mb-6">Configurações</p>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col ">
          <p className="text-gray-500 dark:text-gray-400 mb-2">
            Meta diária (ml)
          </p>
          <input
            value={inputData.goal}
            onChange={(event) => handleInputValue(event)}
            name="goal"
            type="number"
            className="border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-800 dark:text-gray-200"
          />
        </div>

        <div className="flex flex-col ">
          <p className="text-gray-500 dark:text-gray-400 mb-2">
            Sua garrafa (ml)
          </p>
          <input
            value={inputData.yourBottle}
            onChange={(event) => handleInputValue(event)}
            name="yourBottle"
            type="number"
            className="border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-800 dark:text-gray-200"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-10 mb-4">
        <button onClick={saveChange} className="bg-blue-600  py-4 rounded-2xl">
          <p className="text-white font-bold text-center">Salvar alterações</p>
        </button>
        <button
          onClick={handleClear}
          className="py-4 rounded-2xl border border-red-500"
        >
          <p className="text-red-500 font-bold text-center">
            Limpar todos os dados
          </p>
        </button>
      </div>
    </div>
  );
};
