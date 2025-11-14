"use client"

import type React from "react"
import { useState } from "react"
import TaskCard from "./task-card"
import { Plus } from 'lucide-react'
import type { Task, Board } from "@/lib/types"

interface TaskColumnProps {
  board: Board
  onDragStart: (e: React.DragEvent, task: Task, boardId: string) => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent, boardId: string) => void
  onRemoveTask: (boardId: string, taskId: number) => void
  onAddTask: (boardId: string, title: string) => void
}

export default function TaskColumn({
  board,
  onDragStart,
  onDragOver,
  onDrop,
  onRemoveTask,
  onAddTask,
}: TaskColumnProps) {
  const [showAddTask, setShowAddTask] = useState<boolean>(false)
  const [newTaskTitle, setNewTaskTitle] = useState<string>("")

  const handleAddClick = (): void => {
    if (newTaskTitle.trim()) {
      onAddTask(board.id, newTaskTitle)
      setNewTaskTitle("")
      setShowAddTask(false)
    }
  }

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case "high":
        return "bg-red-200 border-red-300"
      case "medium":
        return "bg-yellow-200 border-yellow-300"
      case "low":
        return "bg-green-200 border-green-300"
      default:
        return "bg-gray-200 border-gray-300"
    }
  }

  return (
    <div className="flex-shrink-0 w-80">
      <div
        className={`${board.color} ${board.borderColor} border-2 rounded-lg p-4 min-h-96 flex flex-col bg-white shadow-lg`}
      >
        {/* Header */}
        <div className="mb-4 pb-3 border-b-2 border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">{board.title}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {board.tasks.length} {board.tasks.length === 1 ? "task" : "tasks"}
          </p>
        </div>

        {/* Tasks Container */}
        <div
          className="flex-1 space-y-2 overflow-y-auto mb-4"
          onDragOver={onDragOver}
          onDrop={(e) => onDrop(e, board.id)}
        >
          {board.tasks.map((task: Task) => (
            <TaskCard
              key={task.id}
              task={task}
              priorityColor={getPriorityColor(task.priority)}
              onDragStart={(e) => onDragStart(e, task, board.id)}
              onRemove={() => onRemoveTask(board.id, task.id)}
            />
          ))}
        </div>

        {/* Add Task Section */}
        {!showAddTask ? (
          <button
            onClick={() => setShowAddTask(true)}
            className="w-full flex items-center justify-center gap-2 p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
          >
            <Plus size={18} />
            <span className="text-sm font-medium">Add task</span>
          </button>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddClick()}
              placeholder="Enter task title..."
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddClick}
                className="flex-1 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddTask(false)
                  setNewTaskTitle("")
                }}
                className="flex-1 px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
