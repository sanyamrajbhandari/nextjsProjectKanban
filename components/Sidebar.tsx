import React from "react";

const boards=[
    {name:"Webapp", active:true},
    {name:"Personal", active:false},
    {name:"Fitness Tracker", active:false},
    {name:"Recipe App", active:false},
]

function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 p-5 md:flex">
      {/* logo and name */}
      <div className="flex gap-2 items-center mb-8">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 font-bold text-white ">
          K
        </div>

        <span className="text-lg font-bold tracking-wide text-slate-800">
          KANFLOW
        </span>
      </div>

      <p className="text-sm mb-2 font-semibold text-slate-500">My boards</p>

      <nav className="flex flex-col gap-1">
            {boards.map((board)=>(
                <a 
                key={board.name}
                href="#"
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                    board.active
                    ? "bg-slate-100 font-medium text-slate-8-00"
                    :"text-slate-500 hover:bg-slate-50"
                }`}
                >
                    <span className={`h-1.5 w-1.5 rounded-full ${board.active?"bg-blue-600":"bg-slate-400"}`} />
                    {board.name}
                </a>
            ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
