"use client"

import { useState } from "react"

interface Unit {
  id: string
  type: string
  bedrooms: number
  bathrooms: number
  area: number
  price: number
  floor: number
  orientation: string
  balcony?: boolean
  terrace?: boolean
  parking?: boolean
  storage?: boolean
  available: boolean
  floorPlan?: string
}

interface UnitCardProps {
  unit: Unit
  onSelect?: (unit: Unit) => void
  onViewFloorPlan?: (unit: Unit) => void
  onContactAgent?: (unit: Unit) => void
  selected?: boolean
  className?: string
}

export default function UnitCard({
  unit,
  onSelect,
  onViewFloorPlan,
  onContactAgent,
  selected = false,
  className = "",
}: UnitCardProps) {
  const [imageError, setImageError] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const pricePerSqm = Math.round(unit.price / unit.area)

  return (
    <div
      className={`bg-white rounded-lg border transition-all duration-200 hover:shadow-lg ${
        selected ? "ring-2 ring-blue-500 border-blue-300" : "border-gray-200 hover:border-gray-300"
      } ${className}`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">{unit.type}</h3>
            <p className="text-sm text-gray-600">
              Floor {unit.floor} • {unit.orientation}
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-gray-900">{formatPrice(unit.price)}</div>
            <div className="text-sm text-gray-600">{formatPrice(pricePerSqm)}/m²</div>
          </div>
        </div>

        {/* Availability Status */}
        <div className="mt-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              unit.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {unit.available ? "Available" : "Sold"}
          </span>
        </div>
      </div>

      {/* Floor Plan Preview */}
      {unit.floorPlan && (
        <div className="relative h-32 bg-gray-100">
          {!imageError ? (
            <img
              src={unit.floorPlan || "/placeholder.svg"}
              alt={`${unit.type} floor plan`}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          {unit.floorPlan && (
            <button
              onClick={() => onViewFloorPlan?.(unit)}
              className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center"
            >
              <svg
                className="w-6 h-6 text-white opacity-0 hover:opacity-100 transition-opacity"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </button>
          )}
        </div>
      )}

      {/* Unit Details */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
              />
            </svg>
            {unit.bedrooms} bedroom{unit.bedrooms !== 1 ? "s" : ""}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
              />
            </svg>
            {unit.bathrooms} bathroom{unit.bathrooms !== 1 ? "s" : ""}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
            {unit.area}m²
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-4">
          {unit.balcony && <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Balcony</span>}
          {unit.terrace && <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Terrace</span>}
          {unit.parking && (
            <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Parking</span>
          )}
          {unit.storage && (
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Storage</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {unit.available && onSelect && (
            <button
              onClick={() => onSelect(unit)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selected ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600 hover:bg-blue-100"
              }`}
            >
              {selected ? "Selected" : "Select Unit"}
            </button>
          )}
          {onContactAgent && (
            <button
              onClick={() => onContactAgent(unit)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Contact
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
