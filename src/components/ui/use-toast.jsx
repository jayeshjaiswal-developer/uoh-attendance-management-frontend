import { useState } from "react"

export const useToast = () => {
  const toast = ({ title, description, variant }) => {
    alert(`${variant === 'destructive' ? 'ERROR' : 'SUCCESS'}: ${title}\n${description || ''}`)
  }
  return { toast }
}