"use client"
import { useEffect, useState } from "react";
import { useBoard } from "./BoardProvider";
import BoardColumn from "./BoardColumn";
import Header from "./Header";
import CardModal from "./CardModal";
import type { CardInput } from "@/lib/types";

function Board() {

    
    const state = useBoard();
    const [modalOpened, setModalOpened] = useState(false)

    const [search,setSearch] = useState("")
    useEffect(() => {
        console.log(search)
  }, [search]); // Only re-run if `count` changes
  return (
    <div className="flex flex-col min-w-0 flex-1">
        <Header 
        search={search}
        onSearchChange={setSearch}
        onAddTask={()=>{setModalOpened(true)}}
        />

        <main className="flex flex-1 overflow-x-auto gap-5 items-start p-6">
            {state.state.columns.map((column)=>(
                <BoardColumn
                key={column.id}
                column = {column}
                cards={column.cardIds.map((id)=>state.state.cards[id])
                }
                onAddCard={()=>{}}
                />
            ))}
        </main>

        {modalOpened && <CardModal heading="Add a task" onClose={()=>setModalOpened(false)} onDelete={()=>setModalOpened(false)} />}


    </div>
  )
}

export default Board