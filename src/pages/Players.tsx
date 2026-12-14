import { useState, useEffect } from 'react';
import { Player } from '../types/baseball';
import { initialPlayers } from '../data/initialData';
import AddPlayerForm from '../components/AddPlayerForm';
import PlayerTable from '../components/PlayerTable';

const STORAGE_KEY = 'favorite_baseball_players';

export default function Players() {
  const [players, setPlayers] = useState<Player[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialPlayers;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
  }, [players]);

  const handleAddPlayer = (newPlayer: Omit<Player, 'id'>) => {
    const playerWithId: Player = {
      ...newPlayer,
      id: Date.now().toString(),
    };
    setPlayers((prev) => [...prev, playerWithId]);
  };

  const handleRemovePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-[#0C2340]">
          Favorite Baseball Players
        </h1>
      </div>

      <AddPlayerForm onAddPlayer={handleAddPlayer} />
      <PlayerTable players={players} onRemovePlayer={handleRemovePlayer} />
    </div>
  );
}
