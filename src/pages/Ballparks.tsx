import { visitedBallparks } from '../data/initialData';
import BallparkCard from '../components/BallparkCard';

export default function Ballparks() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0C2340]">Ballparks Visited</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visitedBallparks.map((park) => (
          <BallparkCard key={park.id} ballpark={park} />
        ))}
      </div>
    </div>
  );
}
