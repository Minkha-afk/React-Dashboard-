"use client"

export function UserPerformance() {
  const users = [
    { initials: "AA", amount: "$209,833", percentage: "39.63%", bgColor: "bg-amber-100", textColor: "text-amber-800" },
    { initials: "MA", amount: "$156,841", percentage: "29.56%", bgColor: "bg-teal-500", textColor: "text-white" },
    { initials: "EY", amount: "$117,115", percentage: "22.12%", bgColor: "bg-orange-400", textColor: "text-white" },
    {
      initials: "C",
      amount: "$45,328",
      percentage: "8.55%",
      bgColor: "bg-zinc-900",
      textColor: "text-white",
      isLogo: true,
    },
  ]

  return (
    <div className="flex items-center gap-4 py-2 px-1">
      {users.map((user, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full ${user.bgColor} flex items-center justify-center`}>
            {user.isLogo ? (
              <div className="w-4 h-4 rounded-full border-2 border-white" />
            ) : (
              <span className={`text-[10px] font-medium ${user.textColor}`}>{user.initials}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-zinc-900">{user.amount}</span>
            <span className="text-xs text-zinc-400">{user.percentage}</span>
          </div>
        </div>
      ))}

      <button className="ml-auto px-6 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium rounded-full">
        Delete
      </button>
    </div>
  )
}
