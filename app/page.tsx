"use client";

import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import { initialBoard } from "@/lib/initialData";
import Board from "@/components/Board";
import { BoardProvider } from "@/components/BoardProvider";
export default function Home() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <BoardProvider>
        <Board />
      </BoardProvider>
    </div>
  );
}
