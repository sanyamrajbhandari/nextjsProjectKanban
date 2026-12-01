
//priorities
export type Priority = "low"|"medium"|"high";

export type Card={
    id:string;
    title:string;
    description:string;
    priority:Priority;
    tag:string; //labels like "Design"
    createdAt:string;
}

export type Column={
    id:string;
    title: string;
    cardIds: string[];
}


export type BoardState ={
    cards: Record<string, Card>;
    columns: Column[]

}

export type CardInput = Pick<Card, "title"|
 "description" | "priority" | "tag">;