export interface PathProgress {
  pathId: string;
  completedLevels: string[];
  currentLevel: string | null;
  startedAt: string;
  lastActivityAt: string;
}

export function getProgress(pathId: string): PathProgress | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(`wisdom-path-${pathId}`);
  return data ? JSON.parse(data) : null;
}

export function initProgress(pathId: string, firstLevelId: string): PathProgress {
  const progress: PathProgress = {
    pathId,
    completedLevels: [],
    currentLevel: firstLevelId,
    startedAt: new Date().toISOString(),
    lastActivityAt: new Date().toISOString(),
  };
  saveProgress(progress);
  return progress;
}

export function completeLevel(pathId: string, levelId: string, nextLevelId: string | null): PathProgress {
  const progress = getProgress(pathId) || initProgress(pathId, levelId);
  if (!progress.completedLevels.includes(levelId)) {
    progress.completedLevels.push(levelId);
  }
  progress.currentLevel = nextLevelId;
  progress.lastActivityAt = new Date().toISOString();
  saveProgress(progress);
  return progress;
}

export function isLevelUnlocked(pathId: string, levelId: string, levelIndex: number): boolean {
  if (levelIndex === 0) return true;
  const progress = getProgress(pathId);
  if (!progress) return levelIndex === 0;
  return progress.completedLevels.length >= levelIndex;
}

function saveProgress(progress: PathProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`wisdom-path-${progress.pathId}`, JSON.stringify(progress));
}
