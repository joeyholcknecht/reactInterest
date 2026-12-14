import { Link } from 'react-router';

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="relative rounded-2xl overflow-hidden shadow-lg bg-[#0C2340] text-white">
        <img
          src="/images/hero-baseball.png"
          alt="New York Yankees Dugout"
          className="w-full h-[420px] object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340] via-[#0C2340]/40 to-transparent flex flex-col justify-end p-8 sm:p-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight max-w-2xl">
            Wanting to Be a Baseball Player
          </h1>
          <p className="mt-3 text-slate-200 max-w-xl text-base sm:text-lg">
            Growing up watching Derek Jeter and the New York Yankees made me fall in love
            with baseball.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/players"
              className="bg-white text-[#0C2340] px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-slate-200 transition"
            >
              Favorite Players
            </Link>
            <Link
              to="/ballparks"
              className="border border-white/70 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-white/15 transition"
            >
              Ballparks Visited
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-[#0C2340]">Dream Position</h2>
          <p className="text-slate-600 text-sm mt-2">
            Shortstop, inspired by watching Derek Jeter play the position.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-[#0C2340]">Favorite Team</h2>
          <p className="text-slate-600 text-sm mt-2">
            New York Yankees.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-[#0C2340]">Why Baseball?</h2>
          <p className="text-slate-600 text-sm mt-2">
            It&apos;s entertaining, I loved the players, and it&apos;s the hardest sport, I
            love a challenge.
          </p>
        </div>
      </section>
    </div>
  );
}
