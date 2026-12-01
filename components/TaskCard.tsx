import type { Card, Priority } from "@/lib/types";

const priorityStyles: Record<Priority, string> = {
  low: "bg-emerald-50 text-emerald-600",
  medium: "bg-amber-50 text-amber-600",
  high: "bg-rose-50 text-rose-600",
};

//helper function to format the dates
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
type TaskCardProps = {
  card: Card;
  dimmed?: boolean; //true when the card doesn't match search
  isOverlay?: boolean; //true for flaoting cards when dragging
  onClick?: () => void;
};

function TaskCard({ card, dimmed, isOverlay, onClick }: TaskCardProps) {
  return (
    <div
      className={` bg-white border border-slate-100 rounded-xl cursor-grab p-4 shadow-sm transition hover:shadow-md active:cursor-grabbing`}
    >
      {/* Div for the tags */}
      <div className="flex flex-wra[ gap-2 mb-3">
        <span
          className={`px-2 rounded-md py-0.5 text-xs font-medium capitalize ${priorityStyles[card.priority]}`}
        >
          {card.priority}
        </span>

        <span className="bg-violet-50 text-violet-600 px-2 rounded-md py-0.5 text-xs font-medium capitalize ">
          {card.tag}
        </span>
      </div>

      <h3 className="font-semibold text-slate-800">{card.title}</h3>

      {card.description && (
        <p className="mt-1 text-sm text-slate-500">{card.description}</p>
      )}

      {/* date */}
      <p className="mt-4 text-xs text-slate-400">{formatDate(card.createdAt)}</p>
    </div>
  );
}

export default TaskCard;
