import { useState, FormEvent } from 'react';
import { Player } from '../types/baseball';

interface AddPlayerFormProps {
  onAddPlayer: (player: Omit<Player, 'id'>) => void;
}

export default function AddPlayerForm({ onAddPlayer }: AddPlayerFormProps) {
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [position, setPosition] = useState('');
  const [jerseyNumber, setJerseyNumber] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !team.trim()) return;

    onAddPlayer({
      name: name.trim(),
      team: team.trim(),
      position: position.trim() || 'Player',
      jerseyNumber: jerseyNumber.trim() || '0',
      reason: reason.trim() || 'Favorite baseball player.',
    });

    setName('');
    setTeam('');
    setPosition('');
    setJerseyNumber('');
    setReason('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8"
    >
      <h2 className="text-xl font-bold text-[#0C2340] mb-4">Add a Favorite Player</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Player Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C2340]"
        />
        <input
          type="text"
          placeholder="Team *"
          value={team}
          onChange={(e) => setTeam(e.target.value)}
          required
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C2340]"
        />
        <input
          type="text"
          placeholder="Position (e.g. Shortstop)"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C2340]"
        />
        <input
          type="text"
          placeholder="Jersey # (e.g. 2)"
          value={jerseyNumber}
          onChange={(e) => setJerseyNumber(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C2340]"
        />
      </div>

      <div className="mt-4 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Why are they a favorite?"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C2340]"
        />
        <button
          type="submit"
          className="bg-[#0C2340] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
        >
          + Add Player
        </button>
      </div>
    </form>
  );
}
