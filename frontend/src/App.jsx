
import Leaderboard from'./components/Leaderboard.jsx'
import LiveActivity from './components/LiveActivity.jsx'
function App() {
  return (
      <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">

          <div>
              <h1 className="text-3xl text-center font-bold">
                Live Leaderboard
              </h1>
            <div className="mb-2 flex items-center gap-3">

              <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm font-medium text-green-400">
                ● LIVE
              </span>
            </div>

            <p className="text-center text-slate-400">
              Track the rankings in real time
            </p>
          </div>

          {/* Timer */}

        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-4 ">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">
              Participants
            </p>

            <p className="mt-2 text-2xl font-bold">
              128
            </p>
          </div>


          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">
              Submissions
            </p>

            <p className="mt-2 text-2xl font-bold">
              1,842
            </p>
          </div>
    <div className="rounded-xl border border-slate-800 bg-slate-900 px-6 py-4 text-center">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Time Remaining
            </p>

            <p className="mt-1 text-2xl font-bold">
              01:24:32
            </p>
          </div>
        </div>

        {/* Leaderboard */}
        <Leaderboard />
        
      </div>
    </div>
  );
}

export default App;
