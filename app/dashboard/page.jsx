"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  const [coins, setCoins] = useState(0);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (!token) router.push("/login");

    axios.get("http://localhost:4000/ecoin", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setCoins(res.data.balance));
  }, []);

  const buyCoins = async () => {
    try {
      const res = await axios.post(
        "http://localhost:4000/ecoin/buy",
        { amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCoins(res.data.newBalance);
      setMsg("Purchased successfully!");
    } catch (err) {
      setMsg("Error buying coins.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <p className="mb-4 text-lg font-semibold">
        Current Balance: {coins} eCoins
      </p>

      <input
        className="border p-2 rounded w-full"
        type="number"
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button
        onClick={buyCoins}
        className="w-full mt-3 bg-green-600 text-white p-2 rounded"
      >
        Buy Coins
      </button>

      <button
        onClick={logout}
        className="w-full mt-3 bg-red-600 text-white p-2 rounded"
      >
        Logout
      </button>

      {msg && <p className="mt-3 text-center">{msg}</p>}
    </div>
  );
}
