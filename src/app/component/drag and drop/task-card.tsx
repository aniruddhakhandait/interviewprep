"use client"

import type React from "react"
import { X } from 'lucide-react'
import type { Task } from "@/lib/types"

interface TaskCardProps {
  task: Task
  priorityColor: string
  onDragStart: (e: React.DragEvent) => void
  onRemove: () => void
}

export default function TaskCard({ task, priorityColor, onDragStart, onRemove }: TaskCardProps) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className={`${priorityColor} p-3 rounded-lg border-l-4 cursor-move hover:shadow-md transition-shadow bg-white`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 break-words">{task.title}</p>
          <span className="inline-block mt-2 text-xs font-semibold px-2 py-0.5 rounded-full capitalize">
            {task.priority}
          </span>
        </div>
        <button
          onClick={onRemove}
          className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
          title="Delete task"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
