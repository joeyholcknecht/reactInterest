import { Player } from '../types/baseball';

interface PlayerTableProps {
  players: Player[];
  onRemovePlayer: (id: string) => void;
}

export default function PlayerTable({ players, onRemovePlayer }: PlayerTableProps) {
  if (players.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center text-slate-500">
        No players added yet.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#0C2340] text-white text-sm uppercase tracking-wider">
            <th className="py-3 px-4">Player</th>
            <th className="py-3 px-4">Team</th>
            <th className="py-3 px-4">Position</th>
            <th className="py-3 px-4">Jersey #</th>
            <th className="py-3 px-4">Why They&apos;re a Favorite</th>
            <th className="py-3 px-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm">
          {players.map((player) => (
            <tr key={player.id} className="hover:bg-slate-50 transition">
              <td className="py-3 px-4 font-semibold text-slate-900">
                <div className="flex items-center gap-3">
                  {player.image ? (
                    <img
                      src={player.image}
                      alt={player.name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-300 shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#0C2340] text-white flex items-center justify-center font-bold shrink-0">
                      #{player.jerseyNumber}
                    </div>
                  )}
                  <span>{player.name}</span>
                </div>
              </td>
              <td className="py-3 px-4 text-slate-700">{player.team}</td>
              <td className="py-3 px-4 text-slate-700">{player.position}</td>
              <td className="py-3 px-4 font-bold text-[#0C2340]">#{player.jerseyNumber}</td>
              <td className="py-3 px-4 text-slate-600 max-w-md">{player.reason}</td>
              <td className="py-3 px-4 text-right">
                <button
                  onClick={() => onRemovePlayer(player.id)}
                  className="bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-red-700 transition cursor-pointer"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
