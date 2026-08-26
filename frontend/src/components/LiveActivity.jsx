// keep streaming data from pub/sub


function LiveActivity() {
  const activities = [
    {
      id: 1,
      player: "Rahul",
      score: 50,
      time: "just now",
    },
    {
      id: 2,
      player: "Alex",
      score: 30,
      time: "5 sec ago",
    },
    {
      id: 3,
      player: "John",
      score: 20,
      time: "12 sec ago",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">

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

      {/* Activity list */}
      <div className="divide-y divide-slate-800">

        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between px-5 py-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500/10 text-green-400">
                +
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  {activity.player}
                </p>

                <p className="text-xs text-slate-500">
                  Score increased
                </p>
              </div>

            </div>

            <div className="text-right">

              <p className="font-semibold text-green-400">
                +{activity.score}
              </p>

              <p className="text-xs text-slate-500">
                {activity.time}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default LiveActivity;