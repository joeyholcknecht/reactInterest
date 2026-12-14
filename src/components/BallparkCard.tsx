import { Ballpark } from '../types/baseball';

interface BallparkCardProps {
  ballpark: Ballpark;
}

export default function BallparkCard({ ballpark }: BallparkCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition">
      <div className="h-56 overflow-hidden bg-slate-900">
        <img
          src={ballpark.image}
          alt={ballpark.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-[#0C2340]">{ballpark.name}</h3>
        <p className="text-sm font-medium text-slate-500 mt-1">
          {ballpark.team} &bull; {ballpark.location}
        </p>
      </div>
    </div>
  );
}
