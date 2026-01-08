import { useWater } from "../context/WaterContext";

export const History = () => {
  const { history } = useWater();

  const total = history.reduce((sum, h) => sum + h.amount, 0);

  return (
    <div className="w-screen flex flex-col pt-24">
      <p className="text-2xl font-bold text-blue-600 mb-4">Histórico</p>

      <p className="dark:text-gray-200 text-gray-600 mb-6">
        Total acumulado: {total} ml
      </p>

      {history.map((item) => (
        <div className="flex justify-between py-4 border-b border-gray-300 dark:border-gray-200 ">
          <p className="text-gray-700 dark:text-gray-300">{item.date}</p>
          <p className="font-bold text-blue-500">{item.amount} ml</p>
        </div>
      ))}
    </div>
  );
};
