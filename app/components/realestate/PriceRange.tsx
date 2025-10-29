"use client"

import { useState, useEffect } from "react"

interface PriceRangeProps {
  min?: number
  max?: number
  value: [number, number]
  onChange: (value: [number, number]) => void
  step?: number
  formatValue?: (value: number) => string
  className?: string
}

export default function PriceRange({
  min = 0,
  max = 2000000,
  value,
  onChange,
  step = 10000,
  formatValue = (val) => `€${val.toLocaleString()}`,
  className = "",
}: PriceRangeProps) {
  const [localValue, setLocalValue] = useState(value)
  const [inputValues, setInputValues] = useState({
    min: value[0].toString(),
    max: value[1].toString(),
  })

  useEffect(() => {
    setLocalValue(value)
    setInputValues({
      min: value[0].toString(),
      max: value[1].toString(),
    })
  }, [value])

  const handleSliderChange = (index: number, newValue: string) => {
    const numValue = Number.parseInt(newValue)
    const newRange: [number, number] = [...localValue]
    newRange[index] = numValue

    // Ensure min doesn't exceed max and vice versa
    if (index === 0 && numValue > localValue[1]) {
      newRange[1] = numValue
    } else if (index === 1 && numValue < localValue[0]) {
      newRange[0] = numValue
    }

    setLocalValue(newRange)
    onChange(newRange)
  }

  const handleInputChange = (type: "min" | "max", value: string) => {
    setInputValues((prev) => ({ ...prev, [type]: value }))
  }

  const handleInputBlur = (type: "min" | "max") => {
    const numValue = Number.parseInt(inputValues[type]) || 0
    const clampedValue = Math.max(min, Math.min(max, numValue))

    const newRange: [number, number] = [...localValue]
    if (type === "min") {
      newRange[0] = Math.min(clampedValue, localValue[1])
    } else {
      newRange[1] = Math.max(clampedValue, localValue[0])
    }

    setLocalValue(newRange)
    setInputValues({
      min: newRange[0].toString(),
      max: newRange[1].toString(),
    })
    onChange(newRange)
  }

  const percentage = (val: number) => ((val - min) / (max - min)) * 100

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Input Fields */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
          <input
            type="number"
            value={inputValues.min}
            onChange={(e) => handleInputChange("min", e.target.value)}
            onBlur={() => handleInputBlur("min")}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
          <input
            type="number"
            value={inputValues.max}
            onChange={(e) => handleInputChange("max", e.target.value)}
            onBlur={() => handleInputBlur("max")}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="2000000"
          />
        </div>
      </div>

      {/* Dual Range Slider */}
      <div className="relative">
        <div className="relative h-2 bg-gray-200 rounded-lg">
          {/* Active Range */}
          <div
            className="absolute h-2 bg-blue-600 rounded-lg"
            style={{
              left: `${percentage(localValue[0])}%`,
              width: `${percentage(localValue[1]) - percentage(localValue[0])}%`,
            }}
          />

          {/* Min Slider */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={localValue[0]}
            onChange={(e) => handleSliderChange(0, e.target.value)}
            className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
          />

          {/* Max Slider */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={localValue[1]}
            onChange={(e) => handleSliderChange(1, e.target.value)}
            className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
          />
        </div>

        {/* Value Labels */}
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>{formatValue(localValue[0])}</span>
          <span>{formatValue(localValue[1])}</span>
        </div>
      </div>

      <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider-thumb::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  )
}
