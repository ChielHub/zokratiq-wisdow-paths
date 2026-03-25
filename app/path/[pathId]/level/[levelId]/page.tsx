"use client";

import { useParams, useRouter } from "next/navigation";
import { getPath, getLevel } from "@/lib/paths";
import { completeLevel } from "@/lib/progress";
import ChatInterface from "@/components/ChatInterface";
import Assignment from "@/components/Assignment";
import { useState } from "react";

export default function LevelPage() {
  const params = useParams();
  const router = useRouter();
  const pathId = params.pathId as string;
  const levelId = params.levelId as string;
  const path = getPath(pathId);
  const level = getLevel(pathId, levelId);
  const [showAssignment, setShowAssignment] = useState(false);

  if (!path || !level) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl text-white mb-2">Level not found</h1>
        <a href="/" className="text-blue-400 hover:text-blue-300">← Back to paths</a>
      </div>
    );
  }

  const currentIndex = path.levels.findIndex(l => l.id === levelId);
  const nextLevel = currentIndex < path.levels.length - 1 ? path.levels[currentIndex + 1] : null;

  const handleComplete = () => {
    setShowAssignment(true);
    completeLevel(pathId, levelId, nextLevel?.id ?? null);
  };

  const handleContinue = () => {
    if (nextLevel) {
      router.push(`/path/${pathId}/level/${nextLevel.id}`);
    } else {
      router.push(`/path/${pathId}`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <a
          href={`/path/${pathId}`}
          className="text-sm text-gray-500 hover:text-gray-400 transition-colors"
        >
          ← Back to path
        </a>
        <span className="text-sm text-gray-600">
          Level {level.number} of {path.levels.length}
        </span>
      </div>

      <h1 className="text-2xl font-bold text-white">{level.title}</h1>

      {!showAssignment ? (
        <ChatInterface
          pathId={pathId}
          levelId={levelId}
          provocation={level.provocation}
          onComplete={handleComplete}
        />
      ) : (
        <div className="space-y-6 py-8">
          <div className="text-center">
            <h2 className="text-xl text-white mb-2">Level Complete</h2>
            <p className="text-gray-400">
              Take this assignment into the real world.
            </p>
          </div>

          <Assignment
            instruction={level.assignment.instruction}
            timeframe={level.assignment.timeframe}
          />

          <div className="text-center pt-4">
            <button
              onClick={handleContinue}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              {nextLevel ? `Continue to Level ${nextLevel.number}` : "Back to Path Overview"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
