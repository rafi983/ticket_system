export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* In-Progress Card */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
            <defs>
              <pattern id="lines1" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="20" y2="20" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect fill="url(#lines1)" width="400" height="300" />
          </svg>
        </div>
        <div className="relative z-10 text-center">
          <p className="text-white/80 text-lg mb-2">In-Progress</p>
          <p className="text-5xl font-bold">{stats.inProgress}</p>
          <p className="text-white/60 text-sm mt-2">
            {stats.total > 0 ? `${Math.round((stats.inProgress / stats.total) * 100)}%` : '0%'} of total
          </p>
        </div>
      </div>

      {/* Resolved Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
            <defs>
              <pattern id="lines2" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="20" y2="20" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect fill="url(#lines2)" width="400" height="300" />
          </svg>
        </div>
        <div className="relative z-10 text-center">
          <p className="text-white/80 text-lg mb-2">Resolved</p>
          <p className="text-5xl font-bold">{stats.resolved}</p>
          <p className="text-white/60 text-sm mt-2">
            {stats.total > 0 ? `${Math.round((stats.resolved / stats.total) * 100)}%` : '0%'} of total
          </p>
        </div>
      </div>
    </div>
  )
}
