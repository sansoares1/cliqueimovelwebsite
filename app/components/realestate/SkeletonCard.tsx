"use client"

interface SkeletonCardProps {
  variant?: "property" | "development" | "unit"
  className?: string
}

export default function SkeletonCard({ variant = "property", className = "" }: SkeletonCardProps) {
  const baseClasses = "bg-white rounded-lg border border-gray-200 overflow-hidden animate-pulse"

  if (variant === "unit") {
    return (
      <div className={`${baseClasses} ${className}`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="h-5 bg-gray-200 rounded w-24"></div>
            <div className="h-6 bg-gray-200 rounded w-20"></div>
          </div>
          <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-16"></div>
        </div>

        {/* Floor Plan */}
        <div className="h-32 bg-gray-200"></div>

        {/* Content */}
        <div className="p-4">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>

          <div className="flex gap-2 mb-4">
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
            <div className="h-6 bg-gray-200 rounded-full w-20"></div>
          </div>

          <div className="flex gap-2">
            <div className="h-8 bg-gray-200 rounded flex-1"></div>
            <div className="h-8 bg-gray-200 rounded w-20"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${baseClasses} ${className}`}>
      {/* Image */}
      <div className="h-48 bg-gray-200"></div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Price */}
        <div className="flex items-start justify-between mb-2">
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="h-6 bg-gray-200 rounded w-20"></div>
        </div>

        {/* Location */}
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>

        {/* Features */}
        <div className="flex items-center gap-4 mb-3">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>

        {/* Status/Type */}
        {variant === "development" && <div className="h-6 bg-gray-200 rounded w-24 mb-3"></div>}

        {/* Description */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <div className="h-9 bg-gray-200 rounded flex-1"></div>
          <div className="h-9 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    </div>
  )
}
