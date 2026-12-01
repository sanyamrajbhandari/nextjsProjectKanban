"use client"
import type {Card, Column} from "@/lib/types";
import TaskCard from "./TaskCard";


type BoardColumnProps ={
    column: Column;
    cards: Card[];
    onAddCard: () => void;
}

function BoardColumn({
    column,
    cards,
    onAddCard
}: BoardColumnProps) {
  return (
    <section className="flex w-72 shrink-0 flex-col rounded-2xl bg-slate-100/80 p-3">
        
        <header className="mb-3 flex items-center gap-2 px-1">
            <h2 className="font-semibold text-slate-700">{column.title}</h2>
            <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-600">{cards.length}</span>
        </header>

        {/* Card list */}
        <div className="flex flex-col min-h-24 gap-3">
            {cards.map((card)=>(
                <TaskCard key={card.id} card={card} />
            ))}
        </div>

        <button
        onClick={onAddCard}
        className="mt-3 rounded-xl py-2 text-sm font-medium text-slate-500 transition hover:bg-white hover:text-slate-700">
            + Add a card
        </button>
    </section>
  )
}

export default BoardColumn