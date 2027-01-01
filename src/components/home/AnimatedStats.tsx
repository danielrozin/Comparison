/**
 * Home stats. Dec 2026 (C4): the numbers render as they are, in the server
 * HTML. The old count-up started at 0, so crawlers, AI readers and slow
 * phones saw "0+ Comparisons, 0 Categories, 0/7, 0%". The made-up "24/7
 * Available" card is gone.
 */

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  gradient: string;
  icon: React.ReactNode;
}

function StatCard({ stat }: { stat: StatItem }) {
  return (
    <li className="bg-white rounded-2xl p-5 shadow-sm border border-border hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center text-center">
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-sm mb-3`}>
        {stat.icon}
      </div>
      <div className="text-2xl font-black text-text tabular-nums">
        {stat.value.toLocaleString("en-US")}{stat.suffix ?? ""}
      </div>
      <div className="text-xs text-text-secondary mt-1 font-medium">{stat.label}</div>
    </li>
  );
}

interface AnimatedStatsProps {
  totalCount: number;
  categoryCount: number;
}

export function AnimatedStats({ totalCount, categoryCount }: AnimatedStatsProps) {
  const stats: StatItem[] = [
    {
      value: totalCount,
      label: "Comparisons",
      gradient: "from-indigo-500 to-purple-600",
      icon: (
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h7a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      value: categoryCount,
      label: "Categories",
      gradient: "from-emerald-500 to-teal-600",
      icon: (
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
        </svg>
      ),
    },
    {
      value: 100,
      suffix: "%",
      label: "Free",
      gradient: "from-rose-500 to-pink-600",
      icon: (
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  return (
    <ul role="list" aria-label="Site statistics" className="grid grid-cols-3 gap-3 sm:gap-6 list-none">
      {stats.map((stat) => (
        <StatCard key={stat.label} stat={stat} />
      ))}
    </ul>
  );
}
