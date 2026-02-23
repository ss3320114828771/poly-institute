'use client'

import { useState } from 'react'

interface DropdownProps {
  options: string[]
  onSelect: (option: string) => void
  placeholder?: string
}

export default function Dropdown({ options, onSelect, placeholder = 'Select' }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState('')

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-700 px-4 py-2 rounded w-full text-left"
      >
        {selected || placeholder}
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-gray-800 mt-1 rounded shadow-lg">
          {options.map((opt) => (
            <button
              key={opt}
              className="w-full text-left px-4 py-2 hover:bg-gray-700"
              onClick={() => {
                setSelected(opt)
                onSelect(opt)
                setIsOpen(false)
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}