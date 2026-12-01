"use client"

import { BoardAction, boardReducer } from "@/lib/boardReducer"
import { initialBoard } from "@/lib/initialData"
import { BoardState } from "@/lib/types"
import { createContext, Dispatch, ReactNode, useContext, useReducer } from "react"

type BoardContextValue ={
    state: BoardState;
    dispatch: Dispatch<BoardAction>
}

const BoardContext = createContext<BoardContextValue | null>(null);


export function BoardProvider({children}: {children: ReactNode}){
    const [state,dispatch] =  useReducer(boardReducer, initialBoard)
    return <BoardContext value={{state,dispatch}}>{children}</BoardContext>
}


export function useBoard(){
    const context = useContext(BoardContext);
    if(!context){
        throw new Error ("useBoard must be used inside of <Board Provider>")
    }
    return context;
}