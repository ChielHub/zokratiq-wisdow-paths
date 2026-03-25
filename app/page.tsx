import Link from "next/link";
import { paths } from "@/lib/paths";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center pt-12 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          See what others can&apos;t.
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Interactive philosophical journeys that sharpen your perception.
          Each path is a Socratic conversation — an AI guide helps you discover
          blind spots you didn&apos;t know you had.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
          Available Paths
        </h2>
        {paths.map(path => (
          <Link key={path.id} href={`/path/${path.id}`}>
            <div className="group p-8 rounded-xl border border-gray-800/50 hover:border-blue-800/50 bg-gray-900/20 hover:bg-gray-900/40 transition-all">
              <div className="text-xs text-blue-400 font-medium uppercase tracking-wider mb-2">
                {path.pillar}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-1 group-hover:text-blue-100 transition-colors">
                {path.title}
              </h3>
              <p className="text-gray-500 mb-4">{path.subtitle}</p>
              <p className="text-gray-400 leading-relaxed mb-4">
                {path.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{path.levels.length} levels</span>
                <span>·</span>
                <span>~30 min each</span>
                <span className="ml-auto text-blue-400 group-hover:translate-x-1 transition-transform">
                  Start journey →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section className="text-center py-8 border-t border-gray-800/50">
        <p className="text-sm text-gray-600">
          Powered by Zokratiq — Reality calibration before strategy.
        </p>
      </section>
    </div>
  );
}
