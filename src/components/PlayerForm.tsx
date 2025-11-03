import { useState } from "react";
import { createTournament } from "../services/tournamentService";
import { Tournament } from "../types/tournament";

export default function PlayerForm() {
  const [players, setPlayers] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [tournamentName, setTournamentName] = useState("");
  const [type, setType] = useState<"1v1" | "group">("1v1");
  const [loading, setLoading] = useState(false);

  const addPlayer = () => {
    if (!name.trim()) return;
    setPlayers([...players, name]);
    setName("");
  };

  const startTournament = async () => {
    if (!tournamentName.trim() || players.length < 2) {
      alert("Please enter a tournament name and at least 2 players!");
      return;
    }

    setLoading(true);
    try {
      const tournament: Tournament = {
        name: tournamentName,
        type,
        players: players.map((p, i) => ({
          id: i.toString(),
          name: p,
          points: 0,
        })),
        matches: [],
      };

      const id = await createTournament(tournament);
      alert(`✅ Tournament created successfully! ID: ${id}`);

      setPlayers([]);
      setTournamentName("");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create tournament");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-800 text-white rounded-2xl max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create Tournament</h2>

      <input
        className="w-full mb-3 p-2 rounded text-black"
        placeholder="Tournament Name"
        value={tournamentName}
        onChange={(e) => setTournamentName(e.target.value)}
      />

      <select
        className="w-full mb-3 p-2 rounded text-black"
        value={type}
        onChange={(e) => setType(e.target.value as "1v1" | "group")}
      >
        <option value="1v1">1v1</option>
        <option value="group">Group</option>
      </select>

      <div className="flex gap-2 mb-3">
        <input
          className="flex-1 p-2 rounded text-black"
          placeholder="Player Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addPlayer} className="bg-blue-500 px-4 py-2 rounded">
          Add
        </button>
      </div>

      <ul className="mb-3 space-y-1">
        {players.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <button
        onClick={startTournament}
        className="bg-green-600 w-full py-2 rounded font-semibold disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Creating..." : "Start Tournament"}
      </button>
    </div>
  );
}
