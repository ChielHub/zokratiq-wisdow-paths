import Link from "next/link";

interface LevelCardProps {
  pathId: string;
  levelId: string;
  number: number;
  title: string;
  provocation: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
}

export default function LevelCard({
  pathId,
  levelId,
  number,
  title,
  provocation,
  isUnlocked,
  isCompleted,
  isCurrent,
}: LevelCardProps) {
  const content = (
    <div
      className={`relative p-6 rounded-xl border transition-all ${
        isCompleted
          ? "bg-blue-950/30 border-blue-800/50"
          : isCurrent
          ? "bg-gray-800/50 border-blue-500/50 shadow-lg shadow-blue-500/10"
          : isUnlocked
          ? "bg-gray-800/30 border-gray-700/50 hover:border-gray-600/50 hover:bg-gray-800/50"
          : "bg-gray-900/20 border-gray-800/30 opacity-50"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
            isCompleted
              ? "bg-blue-600 text-white"
              : isCurrent
              ? "bg-blue-600/20 text-blue-400 border border-blue-500/50"
              : "bg-gray-800 text-gray-500 border border-gray-700"
          }`}
        >
          {isCompleted ? "\u2713" : number}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium mb-1 ${isUnlocked ? "text-white" : "text-gray-500"}`}>
            {title}
          </h3>
          <p className={`text-sm leading-relaxed line-clamp-2 ${isUnlocked ? "text-gray-400" : "text-gray-600"}`}>
            {provocation}
          </p>
        </div>
      </div>
      {!isUnlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/60 rounded-xl">
          <span className="text-gray-500 text-sm">Complete previous level to unlock</span>
        </div>
      )}
    </div>
  );

  if (isUnlocked) {
    return (
      <Link href={`/path/${pathId}/level/${levelId}`}>
        {content}
      </Link>
    );
  }

  return content;
}
