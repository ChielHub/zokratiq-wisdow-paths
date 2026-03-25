"use client";

import { useParams } from "next/navigation";
import { getPath } from "@/lib/paths";
import { getProgress, initProgress, isLevelUnlocked } from "@/lib/progress";
import LevelCard from "@/components/LevelCard";
import ProgressBar from "@/components/ProgressBar";
import { useEffect, useState } from "react";

export default function PathOverview() {
  const params = useParams();
  const pathId = params.pathId as string;
  const path = getPath(pathId);
  const [progress, setProgress] = useState<ReturnType<typeof getProgress>>(null);

  useEffect(() => {
    if (!path) return;
    let p = getProgress(pathId);
    if (!p) {
      p = initProgress(pathId, path.levels[0].id);
    }
    setProgress(p);
  }, [pathId, path]);

  if (!path) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl text-white mb-2">Path not found</h1>
        <a href="/" className="text-blue-400 hover:text-blue-300">← Back to paths</a>
      </div>
    );
  }

  const completedCount = progress?.completedLevels.length ?? 0;

  return (
    <div className="space-y-8">
      <div>
        <a href="/" className="text-sm text-gray-500 hover:text-gray-400 transition-colors">
          ← All paths
        </a>
      </div>

      <div>
        <div className="text-xs text-blue-400 font-medium uppercase tracking-wider mb-2">
          {path.pillar}
        </div>
        <h1 className="text-3xl font-bold text-white mb-1">{path.title}</h1>
        <p className="text-gray-400">{path.subtitle}</p>
      </div>

      <ProgressBar completed={completedCount} total={path.levels.length} />

      <div className="space-y-3">
        {path.levels.map((level, index) => (
          <LevelCard
            key={level.id}
            pathId={pathId}
            levelId={level.id}
            number={level.number}
            title={level.title}
            provocation={level.provocation}
            isUnlocked={isLevelUnlocked(pathId, level.id, index)}
            isCompleted={progress?.completedLevels.includes(level.id) ?? false}
            isCurrent={progress?.currentLevel === level.id}
          />
        ))}
      </div>
    </div>
  );
}
