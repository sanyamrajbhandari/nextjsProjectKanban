import { BoardState, Card, CardInput } from "./types";


export type BoardAction = 
| {type:"ADD_CARD"; columnId:string; card: Card}
| {type: "EDIT_CARD"; cardId:string; changes: CardInput}
|{type: "DELETE_CARD"; cardId: string}


export function boardReducer(state:BoardState, action: BoardAction): BoardState{

    switch(action.type){
        case "ADD_CARD":{
            return{
                cards: {...state.cards, [action.card.id]: action.card},
                columns: state.columns.map((column)=>
                column.id === action.columnId
            ?{...column, cardIds:[...column.cardIds, action.card.id]}
            :column)
            }
        }

        case "EDIT_CARD":{
            const existing = state.cards[action.cardId];
            if(!existing) return state;
            return{
                ...state,
                cards:{
                    ...state.cards,
                    [action.cardId]:{...existing, ...action.changes}
                }
            }
        }

        case "DELETE_CARD":{
            const cards = {...state.cards};
            delete cards[action.cardId];
            return{
                cards,
                columns: state.columns.map((column)=>({
                    ...column,
                    cardIds: column.cardIds.filter((id)=> id !== action.cardId)
                }))
            }
        }

        default:
            return state;
    }
}