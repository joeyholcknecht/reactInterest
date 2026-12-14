export default function About() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="p-8 sm:p-10 flex flex-col justify-center space-y-5">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Why I Wanted to Be a Baseball Player
          </h1>
          <p className="text-slate-600 leading-relaxed">
            Growing up, my dream was to be a baseball player and play{' '}
            <strong className="text-slate-900">shortstop</strong> for the{' '}
            <strong className="text-slate-900">New York Yankees</strong>. Baseball was always
            entertaining to watch, and I fell in love with the players as well.
          </p>
          <p className="text-slate-600 leading-relaxed">
            I was also drawn to baseball because it&apos;s the hardest sport to play, and I
            love a challenge.
          </p>
          <p className="text-slate-600 leading-relaxed">
            <strong className="text-slate-900">Derek Jeter</strong> was my hero growing up.
            At my first ever baseball game, watching Derek Jeter make an insane play made me
            fall in love with the sport.
          </p>
        </div>

        <div className="bg-slate-100">
          <img
            src="/images/about-story.png"
            alt="Derek Jeter Jump Throw"
            className="w-full h-full max-h-[540px] object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
