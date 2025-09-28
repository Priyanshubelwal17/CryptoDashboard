"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [chartData, setChartData] = useState([]);
  const [coin, setCoin] = useState("bitcoin");
  const [days, setDays] = useState(7);

  useEffect(async function fetchChartData() {
    fetch(
      `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=${days}`
    );
  },[coin, days]),
    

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
      <p className="text-gray-400">{coin}</p>
    </main>
  );
}
