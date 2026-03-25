export interface Assignment {
  instruction: string;
  timeframe: string;
}

export interface Level {
  id: string;
  number: number;
  title: string;
  provocation: string;
  socraticFocus: string;
  assignment: Assignment;
}

export interface Path {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  pillar: string;
  levels: Level[];
}

export const paths: Path[] = [
  {
    id: "p1-resignation",
    title: "Reality Debugging",
    subtitle: "Why Your Organization Stopped Seeing",
    description: "Most organizations didn't resign loudly. They resigned quietly — from curiosity, from questioning, from seeing what's actually there. This path helps you find where perception died and how to resurrect it.",
    pillar: "P1: The Great Resignation",
    levels: [
      {
        id: "invisible-resignation",
        number: 1,
        title: "The Invisible Resignation",
        provocation: "Most organizations didn't resign loudly. They resigned quietly — from curiosity, from questioning, from seeing what's actually there.",
        socraticFocus: "Ask user about their own org/work. Where has curiosity died? What questions stopped being asked?",
        assignment: {
          instruction: "This week, notice one meeting where everyone agrees too fast. Write down what wasn't said.",
          timeframe: "This week"
        }
      },
      {
        id: "local-maximum-trap",
        number: 2,
        title: "The Local Maximum Trap",
        provocation: "You're optimizing a system nobody questioned. What if the system itself is the problem?",
        socraticFocus: "Guide user to identify one area where they're optimizing within a frame rather than questioning the frame.",
        assignment: {
          instruction: "Pick one process you've never questioned. Ask 'why does this exist?' three times.",
          timeframe: "This week"
        }
      },
      {
        id: "consultants-blind-spot",
        number: 3,
        title: "The Consultant's Blind Spot",
        provocation: "You hired someone to see what you can't. But they see through the same lens you do.",
        socraticFocus: "Explore the user's relationship with external advice. When has outside perspective actually shifted their view vs. confirmed existing beliefs?",
        assignment: {
          instruction: "Ask someone outside your industry to describe your biggest problem. Don't explain context first.",
          timeframe: "This week"
        }
      },
      {
        id: "intellectual-incest",
        number: 4,
        title: "Intellectual Incest",
        provocation: "\"Unless you hire people with nearly no knowledge of the established processes...\" — the only way to see what insiders can't.",
        socraticFocus: "How homogeneous is the user's information diet? Their team? Their advisors?",
        assignment: {
          instruction: "Read one thing this week from a field completely unrelated to your work. Write down one unexpected connection.",
          timeframe: "This week"
        }
      },
      {
        id: "reality-headset",
        number: 5,
        title: "The Reality Headset",
        provocation: "The next competitive advantage isn't data or AI. It's perception. Seeing what your competitors literally cannot see.",
        socraticFocus: "Synthesize levels 1-4. What has the user discovered about their own blind spots? What would they do differently?",
        assignment: {
          instruction: "Write a one-paragraph 'reality report' for your team: What is one thing we've stopped seeing? Share it with one person.",
          timeframe: "This week"
        }
      }
    ]
  }
];

export function getPath(pathId: string): Path | undefined {
  return paths.find(p => p.id === pathId);
}

export function getLevel(pathId: string, levelId: string): Level | undefined {
  const path = getPath(pathId);
  return path?.levels.find(l => l.id === levelId);
}
