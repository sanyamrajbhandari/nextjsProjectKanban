import React from 'react'
type HeadProps ={
    search: string;
    onSearchChange: (value:string) => void;
    onAddTask: () => void;
}

function Header({search, onSearchChange, onAddTask}: HeadProps) {
  return (
    <header className='flex flex-wrap items-center px-6 py-5 border-b border-slate-200 bg-white gap-4'>
        <h1 className='text-3xl font-bold  text-slate-800'>Web App</h1>

        <div className='ml-auto flex items-center gap-3 '>
            <input type="search"
            value={search}
            onChange={(event)=> onSearchChange(event.target.value)}
            placeholder='Search Cards...'
            className='w-56 border border-slate-200 rounded-lg  px-3 py-2 bg-slate-50 outline-none focus:border-blue-500'
             />
            <button
            onClick={onAddTask}
            className='bg-blue-600 rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 cursor-pointer'
            >+ Add Task</button>
        </div>
    </header>
  )
}

export default Header