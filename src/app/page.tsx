"use client"

import DragDropBoard from "@/app/component/drag and drop/drag-dorp-board"

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center">
      <div className="w-full px-4 py-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Manager</h1>
          <p className="text-gray-600 text-lg">Drag and drop tasks between columns to organize your workflow</p>
        </header>
        <div className="flex justify-center">
          <DragDropBoard />
        </div>
      </div>
    </div>
  )
}

