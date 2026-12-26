import { Alert } from "@/components/ui"

export function ErrorMessage({ message }) {
  if (!message) return null
  return <Alert variant="error">{message}</Alert>
}

export function EmptyMessage({ message }) {
  if (!message) return null
  return <Alert variant="warning">{message}</Alert>
}
