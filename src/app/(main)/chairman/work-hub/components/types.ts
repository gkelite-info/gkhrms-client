export interface TeamMemberAssignment {
  id: string
  name: string
  avatar: string
  role: string
  workCapacity: "High" | "Medium" | "Low"
}

export interface UploadedFileItem {
  id: string
  name: string
  size: string
  type: "pdf" | "image"
}

export interface ChatMessage {
  id: string
  sender: "assistant" | "user"
  text?: string
  time: string
  avatar?: string
  workAllocationDocument?: {
    title: string
    subtitle: string
    date: string
  }
  uploadedFiles?: UploadedFileItem[]
  suggestions?: string[]
}
