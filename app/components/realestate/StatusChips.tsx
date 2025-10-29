"use client"

interface StatusChipsProps {
  selectedStatuses: string[]
  onStatusChange: (statuses: string[]) => void
  type?: "development" | "resale"
  className?: string
}

export default function StatusChips({
  selectedStatuses,
  onStatusChange,
  type = "development",
  className = "",
}: StatusChipsProps) {
  const developmentStatuses = [
    { value: "launch", label: "Launch", color: "bg-green-100 text-green-800 border-green-200" },
    {
      value: "under_construction",
      label: "Under Construction",
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    },
    { value: "ready", label: "Ready", color: "bg-blue-100 text-blue-800 border-blue-200" },
    { value: "sold_out", label: "Sold Out", color: "bg-gray-100 text-gray-800 border-gray-200" },
  ]

  const resaleStatuses = [
    { value: "available", label: "Available", color: "bg-green-100 text-green-800 border-green-200" },
    { value: "under_offer", label: "Under Offer", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
    { value: "sold", label: "Sold", color: "bg-red-100 text-red-800 border-red-200" },
    { value: "reserved", label: "Reserved", color: "bg-purple-100 text-purple-800 border-purple-200" },
  ]

  const statuses = type === "development" ? developmentStatuses : resaleStatuses

  const handleToggle = (status: string) => {
    if (selectedStatuses.includes(status)) {
      onStatusChange(selectedStatuses.filter((s) => s !== status))
    } else {
      onStatusChange([...selectedStatuses, status])
    }
  }

  const handleClear = () => {
    onStatusChange([])
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">Status</label>
        {selectedStatuses.length > 0 && (
          <button onClick={handleClear} className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
            Clear
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => {
          const isSelected = selectedStatuses.includes(status.value)
          return (
            <button
              key={status.value}
              onClick={() => handleToggle(status.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                isSelected
                  ? `${status.color} ring-2 ring-blue-500 ring-opacity-50`
                  : `${status.color} hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50`
              }`}
            >
              {status.label}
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

      {selectedStatuses.length > 0 && (
        <div className="text-sm text-gray-600">
          {selectedStatuses.length} status{selectedStatuses.length !== 1 ? "es" : ""} selected
        </div>
      )}
    </div>
  )
}
