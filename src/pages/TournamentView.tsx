import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTournament } from "../services/tournamentService";
import { Tournament } from "../types/tournament";

export default function TournamentView() {
  const { id } = useParams<{ id: string }>();
  const [tournament, setTournament] = useState<Tournament | null>(null);

  useEffect(() => {
    if (id) getTournament(id).then(setTournament);
  }, [id]);

  if (!tournament) return <p className="text-white p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">{tournament.name}</h1>
      <p>Type: {tournament.type}</p>
      <h2 className="text-xl font-semibold mt-4">Players</h2>
      <ul className="list-disc ml-6">
        {tournament.players.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}
