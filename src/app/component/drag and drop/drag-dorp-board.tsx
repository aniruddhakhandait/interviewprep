"use client"

import type React from "react"
import { useState } from "react"
import TaskColumn from "./task-column"
import type { Task, Board } from "@/lib/types"

export default function DragDropBoard() {
  const [boards, setBoards] = useState<Board[]>([
    {
      id: "todo",
      title: "To Do",
      color: "bg-blue-100",
      borderColor: "border-blue-400",
      tasks: [
        { id: 1, title: "Design new landing page", priority: "high" },
        { id: 2, title: "Review API documentation", priority: "medium" },
        { id: 3, title: "Update project dependencies", priority: "low" },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "bg-purple-100",
      borderColor: "border-purple-400",
      tasks: [
        { id: 4, title: "Implement user authentication", priority: "high" },
        { id: 5, title: "Fix responsive design bugs", priority: "medium" },
      ],
    },
    {
      id: "done",
      title: "Done",
      color: "bg-green-100",
      borderColor: "border-green-400",
      tasks: [
        { id: 6, title: "Setup database connection", priority: "high" },
        { id: 7, title: "Create project repository", priority: "medium" },
      ],
    },
  ])

  const [draggedItem, setDraggedItem] = useState<{ task: Task; boardId: string } | null>(null)

  const handleDragStart = (e: React.DragEvent, task: Task, boardId: string): void => {
    setDraggedItem({ task, boardId })
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent): void => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent, targetBoardId: string): void => {
    e.preventDefault()
    if (!draggedItem) return

    const { task, boardId } = draggedItem

    if (boardId === targetBoardId) {
      setDraggedItem(null)
      return
    }

    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id === boardId) {
          return {
            ...board,
            tasks: board.tasks.filter((t: Task) => t.id !== task.id),
          }
        }
        if (board.id === targetBoardId) {
          return {
            ...board,
            tasks: [...board.tasks, task],
          }
        }
        return board
      }),
    )

    setDraggedItem(null)
  }

  const handleRemoveTask = (boardId: string, taskId: number): void => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id === boardId) {
          return {
            ...board,
            tasks: board.tasks.filter((t: Task) => t.id !== taskId),
          }
        }
        return board
      }),
    )
  }

  const handleAddTask = (boardId: string, title: string): void => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id === boardId) {
          const maxId = Math.max(...board.tasks.map((t: Task) => t.id), 0)
          return {
            ...board,
            tasks: [
              ...board.tasks,
              {
                id: maxId + 1,
                title,
                priority: "medium" as const,
              },
            ],
          }
        }
        return board
      }),
    )
  }

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {boards.map((board) => (
        <TaskColumn
          key={board.id}
          board={board}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onRemoveTask={handleRemoveTask}
          onAddTask={handleAddTask}
        />
      ))}
    </div>
  )
}
