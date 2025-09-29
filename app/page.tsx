"use client";

import { useEffect, useState } from "react";
import PriceChart from "./components/PriceChart";

export default function Home() {
  const [chartData, setChartData] = useState([]);
  const [coin, setCoin] = useState("bitcoin");
  const [days, setDays] = useState(7);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = fetch(
          `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=${days}`
        );
        const data = await (await response).json();
        setChartData(data.prices);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchChartData();
  }, [coin, days]);

  const coinOptions = ["bitcoin", "ethereum", "dogecoin"];
  const dayOptions = [1, 7, 30];

  return (
    <main className="min-h-screen flex flex-col items-center p-24 bg-gray-900">
      <h1 className="text-5xl font-bold text-cyan-400">CryptoView Dashboard</h1>
      <div className="my-8 flex gap-8">
        <label htmlFor="">Coin</label>
        <select
          value={coin}
          className="bg-gray-700 rounded-md p-2"
          onChange={(e) => setCoin(e.target.value)}
        >
          {coinOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <label htmlFor="">Time Range</label>
        <select
          value={days}
          name=""
          id=" "
          className="bg-gray-700 rounded-md p-2"
          onChange={(e) => setDays(Number(e.target.value))}
        >
          {dayOptions.map((day) => (
            <option key={day}>{day}</option>
          ))}
        </select>
      </div>
      <div className="w-full max-w-4xl h-96 mt-8 p-4 bg-gray-800 rounded-lg">
        {chartData.length > 0 ? (
          <PriceChart data={chartData} />
        ) : (
          <p className="text-gray-400">Loading...</p>
        )}
      </div>
      <p className="text-gray-400">{chartData.length}</p>
    </main>
  );
}
