import type { BoardState } from "./types";

export const initialBoard: BoardState = {
  cards: {
    "card-1": {
      id: "card-1",
      title: "Create a home page",
      description: "Visually appealing and intuitive page",
      priority: "medium",
      tag: "Design",
      createdAt: "2026-05-20T00:00:00.000Z",
    },
     "card-2": {
      id: "card-2",
      title: "Test the basic flow",
      description: "Write a test plan",
      priority: "low",
      tag: "QA",
      createdAt: "2026-05-21T00:00:00.000Z",
    },
    "card-3": {
      id: "card-3",
      title: "Conduct competitor analysis",
      description: "Collect data and visualize it in a table",
      priority: "high",
      tag: "Research",
      createdAt: "2026-05-22T00:00:00.000Z",
    },
    "card-4": {
      id: "card-4",
      title: "Create a login page",
      description: "Make dropdowns and buttons",
      priority: "medium",
      tag: "Frontend",
      createdAt: "2026-05-18T00:00:00.000Z",
    },
    "card-5": {
      id: "card-5",
      title: "Plan a sprint",
      description: "Split tasks for the whole team",
      priority: "high",
      tag: "Management",
      createdAt: "2026-05-17T00:00:00.000Z",
    },
  },

  columns:[
    {id:"todo", title: "To do", cardIds: ["card-1","card-2"]},
    {id:"in-progess", title: "In Progress", cardIds: ["card-3"]},
    {id:"done", title: "Done", cardIds: ["card-4","card-5"]}
    
  ]
};
