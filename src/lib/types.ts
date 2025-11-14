export interface Task {
  id: number
  title: string
  priority: "high" | "medium" | "low"
}

export interface Board {
  id: string
  title: string
  color: string
  borderColor: string
  tasks: Task[]
}
