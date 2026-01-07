import { useWater } from "../context/WaterContext";

export const Home = () => {
  const { current, goal, addWater, yourBottle } = useWater();
  const progress = Math.min(current / goal, 1);

  return (
    <div className="flex flex-col justify-center items-center dark:bg-black  ">
      <h1 className="text-4xl text-blue-600 font-bold mb-8">Water Tracker</h1>
      <p className="text-4xl font-bold text-blue-600">{current} ml</p>

      <p className="text-gray-500 dark:text-gray-400 mt-2">de {goal} ml</p>

      <div className="w-full h-4 bg-gray-200 dark:bg-gray-800 rounded-full mt-6">
        <div
          style={{ width: `${progress * 100}%` }}
          className="h-4 bg-blue-500 rounded-full"
        />
      </div>

      <div className="flex flex-row gap-4 mt-10">
        {[200, 300, 500].map((v) => (
          <button
            key={v}
            onClick={() => addWater(v)}
            className="bg-blue-600 px-6 py-4 rounded-2xl"
          >
            <p className="text-white font-bold">+{v}ml</p>
          </button>
        ))}
      </div>
      {yourBottle ? (
        <div className="flex flex-col mt-24 items-center">
          <p className="mb-6 text-gray-500 dark:text-gray-400">Sua Garrafa:</p>
          <button
            className="bg-blue-600 w-28 h-28 justify-center items-center rounded-full"
            onClick={() => addWater(yourBottle)}
          >
            <p className="text-white font-bold">+{yourBottle}ml</p>
          </button>
        </div>
      ) : null}
    </div>
  );
};
