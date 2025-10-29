"use client"

interface BedroomsSelectProps {
  value: number[]
  onChange: (bedrooms: number[]) => void
  multiple?: boolean
  className?: string
}

export default function BedroomsSelect({ value, onChange, multiple = true, className = "" }: BedroomsSelectProps) {
  const bedroomOptions = [
    { value: 0, label: "Studio" },
    { value: 1, label: "1 BR" },
    { value: 2, label: "2 BR" },
    { value: 3, label: "3 BR" },
    { value: 4, label: "4 BR" },
    { value: 5, label: "5+ BR" },
  ]

  const handleToggle = (bedrooms: number) => {
    if (multiple) {
      if (value.includes(bedrooms)) {
        onChange(value.filter((b) => b !== bedrooms))
      } else {
        onChange([...value, bedrooms])
      }
    } else {
      onChange(value.includes(bedrooms) ? [] : [bedrooms])
    }
  }

  const handleClear = () => {
    onChange([])
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">Bedrooms</label>
        {value.length > 0 && (
          <button onClick={handleClear} className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {bedroomOptions.map((option) => {
          const isSelected = value.includes(option.value)
          return (
            <button
              key={option.value}
              onClick={() => handleToggle(option.value)}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50"
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      {value.length > 0 && (
        <div className="text-sm text-gray-600">
          Selected: {value.map((v) => bedroomOptions.find((opt) => opt.value === v)?.label).join(", ")}
        </div>
      )}
    </div>
  )
}
