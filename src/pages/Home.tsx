import { useEffect, useState } from "react";
import { getTournaments } from "../services/tournamentService";
import { Tournament } from "../types/tournament";
import { Link } from "react-router-dom";

export default function Home() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);

  useEffect(() => {
    getTournaments().then(setTournaments);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">MLBB Tournaments</h1>
      <Link
        to="/admin"
        className="bg-green-600 px-4 py-2 rounded mb-4 inline-block"
      >
        + Create New
      </Link>
      <div className="grid gap-4 mt-4">
        {tournaments.map((t) => (
          <Link
            key={t.id}
            to={`/tournament/${t.id}`}
            className="p-4 bg-gray-800 rounded-xl hover:bg-gray-700"
          >
            <h2 className="text-xl font-semibold">{t.name}</h2>
            <p>Type: {t.type}</p>
            <p>Players: {t.players.length}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
