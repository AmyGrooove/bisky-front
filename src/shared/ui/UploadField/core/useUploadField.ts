import { useRef, useState } from 'react'
import { isNil } from '@shared/functions/checks/isNil'
import { useSharedText } from '@shared/hooks/useSharedText'
import type { ChangeEvent, DragEvent } from 'react'
import type { IUploadFieldProps } from '../types/IUploadFieldProps'

const useUploadField = (props: IUploadFieldProps) => {
  const {
    accept,
    className,
    isDisabled = false,
    onChange,
    variant = 'big',
  } = props

  const text = useSharedText()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleFile = (file: File | undefined) => {
    if (isDisabled || isNil(file)) {
      return
    }

    const acceptedTypes = accept
      ?.toLowerCase()
      .split(',')
      .map((type) => type.trim())
      .filter(Boolean)

    if (!isNil(acceptedTypes) && acceptedTypes.length > 0) {
      const fileName = file.name.toLowerCase()
      const mimeType = file.type.toLowerCase()
      const isAccepted = acceptedTypes.some((type) => {
        if (type.startsWith('.')) {
          return fileName.endsWith(type)
        }

        if (type.endsWith('/*')) {
          return mimeType.startsWith(type.slice(0, -1))
        }

        return mimeType === type
      })

      if (!isAccepted) {
        return
      }
    }

    onChange(file)
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]

    input.value = ''
    handleFile(file)
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (!event.dataTransfer.types.includes('Files')) {
      return
    }

    event.preventDefault()
    event.dataTransfer.dropEffect = isDisabled ? 'none' : 'copy'
    setIsDragging(!isDisabled)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    handleFile(event.dataTransfer.files[0])
  }

  return {
    accept,
    className,
    handleChange,
    handleClick,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    inputRef,
    isDisabled,
    isDragging,
    text,
    variant,
  }
}

export { useUploadField }
