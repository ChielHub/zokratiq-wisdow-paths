interface AssignmentProps {
  instruction: string;
  timeframe: string;
}

export default function Assignment({ instruction, timeframe }: AssignmentProps) {
  return (
    <div className="bg-gradient-to-br from-blue-950/40 to-gray-900/40 border border-blue-800/30 rounded-xl p-6 mt-6">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">
          Real-World Assignment
        </span>
      </div>
      <p className="text-gray-200 leading-relaxed mb-3">{instruction}</p>
      <p className="text-gray-500 text-sm">{timeframe}</p>
    </div>
  );
}
