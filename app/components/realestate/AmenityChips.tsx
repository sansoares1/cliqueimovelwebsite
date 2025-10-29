"use client"

import { useState } from "react"

interface AmenityChipsProps {
  selectedAmenities: string[]
  onAmenityChange: (amenities: string[]) => void
  availableAmenities?: string[]
  showSearch?: boolean
  maxVisible?: number
  className?: string
}

export default function AmenityChips({
  selectedAmenities,
  onAmenityChange,
  availableAmenities = [
    "Swimming Pool",
    "Gym",
    "Parking",
    "Garden",
    "Balcony",
    "Terrace",
    "Air Conditioning",
    "Elevator",
    "Security",
    "Concierge",
    "Storage",
    "Pet Friendly",
    "Playground",
    "Tennis Court",
    "Spa",
    "Rooftop",
    "BBQ Area",
    "Meeting Room",
    "Coworking",
    "Cinema Room",
  ],
  showSearch = true,
  maxVisible = 12,
  className = "",
}: AmenityChipsProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAll, setShowAll] = useState(false)

  const filteredAmenities = availableAmenities.filter((amenity) =>
    amenity.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const visibleAmenities = showAll ? filteredAmenities : filteredAmenities.slice(0, maxVisible)

  const handleToggle = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      onAmenityChange(selectedAmenities.filter((a) => a !== amenity))
    } else {
      onAmenityChange([...selectedAmenities, amenity])
    }
  }

  const handleClear = () => {
    onAmenityChange([])
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">Amenities</label>
        {selectedAmenities.length > 0 && (
          <button onClick={handleClear} className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
            Clear ({selectedAmenities.length})
          </button>
        )}
      </div>

      {showSearch && (
        <div className="relative">
          <input
            type="text"
            placeholder="Search amenities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <svg
            className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {visibleAmenities.map((amenity) => {
          const isSelected = selectedAmenities.includes(amenity)
          return (
            <button
              key={amenity}
              onClick={() => handleToggle(amenity)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50"
              }`}
            >
              {amenity}
              {isSelected && (
                <svg className="w-4 h-4 inline-block ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          )
        })}
      </div>

      {filteredAmenities.length > maxVisible && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
        >
          {showAll ? "Show Less" : `Show ${filteredAmenities.length - maxVisible} More`}
        </button>
      )}

      {selectedAmenities.length > 0 && (
        <div className="text-sm text-gray-600">
          {selectedAmenities.length} amenit{selectedAmenities.length !== 1 ? "ies" : "y"} selected
        </div>
      )}
    </div>
  )
}
