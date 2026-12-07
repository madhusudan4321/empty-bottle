import {
  AlertTriangleIcon,
  EyeIcon,
  UserIcon,
  WrenchIcon,
  CheckSquareIcon,
  CheckCircleIcon,
  DropletIcon,
  CheckIcon,
} from "@/components/ui/Icons";

const STEPS = [
  { id: "reported", label: "Reported", Icon: AlertTriangleIcon },
  { id: "acknowledged", label: "Acknowledged", Icon: EyeIcon },
  { id: "assigned", label: "Assigned", Icon: UserIcon },
  { id: "in_progress", label: "In Progress", Icon: WrenchIcon },
  { id: "fixed", label: "Fixed", Icon: CheckSquareIcon },
  { id: "verified", label: "Verified", Icon: CheckCircleIcon },
  { id: "available", label: "Available", Icon: DropletIcon },
];

export default function StatusTimeline({ currentStatus, className = "" }) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStatus);

  return (
    <div className={`w-full py-4 ${className}`}>
      {/* Desktop / Tablet: Horizontal Stepper */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Track Line Behind */}
        <div className="absolute top-1/2 left-4 right-4 h-0.5 -translate-y-1/2 bg-slate-200 z-0" />
        {/* Completed Progress Track */}
        <div
          className="absolute top-1/2 left-4 h-0.5 -translate-y-1/2 bg-blue-600 transition-all duration-300 z-0"
          style={{
            width:
              currentIndex <= 0
                ? "0%"
                : `${(currentIndex / (STEPS.length - 1)) * 95}%`,
          }}
        />

        {STEPS.map((step, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const StepIcon = step.Icon;

          return (
            <div
              key={step.id}
              className="flex flex-col items-center relative z-10 group"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
                  isCompleted
                    ? "bg-blue-600 text-white ring-4 ring-blue-50"
                    : isCurrent
                    ? "bg-blue-600 text-white ring-4 ring-blue-100 scale-110 shadow-blue-500/20"
                    : "bg-white text-slate-400 border-2 border-slate-200"
                }`}
                title={step.label}
              >
                {isCompleted ? (
                  <CheckIcon className="w-4 h-4" />
                ) : (
                  <StepIcon className="w-4 h-4" />
                )}
              </div>
              <span
                className={`mt-2 text-[11px] font-medium tracking-tight text-center max-w-[72px] ${
                  isCurrent
                    ? "text-blue-700 font-bold"
                    : isCompleted
                    ? "text-slate-800"
                    : "text-slate-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile: Compact Vertical / Card Stepper */}
      <div className="sm:hidden space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
          <span>Workflow Progress</span>
          <span className="text-blue-600 font-bold">
            Step {Math.max(1, currentIndex + 1)} of {STEPS.length}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {STEPS.map((step, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div
                key={step.id}
                className={`h-2 rounded-full transition-all ${
                  isCompleted
                    ? "bg-blue-600"
                    : isCurrent
                    ? "bg-blue-500 ring-2 ring-blue-200 animate-pulse"
                    : "bg-slate-200"
                }`}
                title={`${step.label}: ${
                  isCompleted ? "Completed" : isCurrent ? "Current" : "Pending"
                }`}
              />
            );
          })}
        </div>
        <div className="text-center mt-2 text-xs">
          <span className="text-slate-500">Current step: </span>
          <span className="font-bold text-blue-700">
            {STEPS[currentIndex]?.label || "Reported"}
          </span>
        </div>
      </div>
    </div>
  );
}
