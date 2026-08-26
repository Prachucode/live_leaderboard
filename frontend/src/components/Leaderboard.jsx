import { useEffect, useState } from "react";
import useLeaderboardSocket from "../hooks/useLeaderboard";

function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [activities, setActivities] = useState([]);

  const realtimeData = useLeaderboardSocket();

  // Initial leaderboard fetch
  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/leaderboard/top"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch leaderboard");
        }

        const data = await response.json();

        // Backend returns:
        // ["player1", "100", "player2", "80", ...]

        const formattedPlayers = [];

        for (let i = 0; i < data.players.length; i += 2) {
          formattedPlayers.push({
            playerId: data.players[i],
            score: Number(data.players[i + 1]),
            rank: i / 2 + 1,
          });
        }

        setPlayers(formattedPlayers);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };

    fetchLeaderboard();
  }, []);

  // Handle realtime WebSocket updates
  useEffect(() => {
    if (realtimeData?.type !== "leaderboard_update") {
      return;
    }

    // Update leaderboard
    setPlayers(realtimeData.players);

    // Create live activity
    const activity = {
      id: Date.now(),
      playerId: realtimeData.playerId,
      score: realtimeData.score,
    };

    // Add newest activity to the top
    // Keep only latest 5 activities
    setActivities((prev) => [
      activity,
      ...prev,
    ].slice(0, 5));

  }, [realtimeData]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

      {/* ================= LEADERBOARD ================= */}

      <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900">

        {/* Header */}
        <div className="border-b border-slate-800 px-6 py-5">

          <h2 className="text-lg font-semibold text-white">
            Live Leaderboard
          </h2>

          <p className="text-sm text-slate-400">
            Track the rankings in real time
          </p>

        </div>

        {/* Column headings */}
        <div className="grid grid-cols-12 border-b border-slate-800 px-6 py-4 text-xs font-medium text-slate-500">

          <div className="col-span-1">
            #
          </div>

          <div className="col-span-5">
            PLAYER
          </div>

          <div className="col-span-2">
            SCORE
          </div>

          <div className="col-span-2">
            SOLVED
          </div>

          <div className="col-span-2">
            CHANGE
          </div>

        </div>

        {/* Players */}
        {players.length === 0 ? (

          <div className="px-6 py-10 text-center text-slate-500">
            No players yet
          </div>

        ) : (

          players.map((player) => (

            <div
              key={player.playerId}
              className="grid grid-cols-12 items-center border-b border-slate-800 px-6 py-4 last:border-b-0"
            >

              {/* Rank */}
              <div className="col-span-1 font-medium text-slate-400">
                {player.rank}
              </div>

              {/* Player */}
              <div className="col-span-5 font-medium text-white">
                {player.playerId}
              </div>

              {/* Score */}
              <div className="col-span-2 font-semibold text-white">
                {player.score}
              </div>

              {/* Solved */}
              <div className="col-span-2 text-slate-400">
                -
              </div>

              {/* Change */}
              <div className="col-span-2 text-green-400">
                -
              </div>

            </div>

          ))

        )}

      </div>


      {/* ================= LIVE ACTIVITY ================= */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900">

        {/* Activity Header */}
        <div className="border-b border-slate-800 px-5 py-4">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="font-semibold text-white">
                Live Activity
              </h2>

              <p className="text-xs text-slate-500">
                Recent score updates
              </p>

            </div>

            <span className="flex items-center gap-2 text-xs font-medium text-green-400">

              <span className="h-2 w-2 rounded-full bg-green-400"></span>

              LIVE

            </span>

          </div>

        </div>


        {/* Activities */}
        <div className="divide-y divide-slate-800">

          {activities.length === 0 ? (

            <div className="px-5 py-8 text-center text-sm text-slate-500">
              Waiting for score updates...
            </div>

          ) : (

            activities.map((activity) => (

              <div
                key={activity.id}
                className="flex items-center justify-between px-5 py-4"
              >

                {/* Player */}
                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500/10 text-green-400">
                    +
                  </div>

                  <div>

                    <p className="text-sm font-medium text-white">
                      {activity.playerId}
                    </p>

                    <p className="text-xs text-slate-500">
                      Score updated
                    </p>

                  </div>

                </div>


                {/* Score */}
                <div className="text-right">

                  <p className="font-semibold text-green-400">
                    +{activity.score}
                  </p>

                  <p className="text-xs text-slate-500">
                    just now
                  </p>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Leaderboard;