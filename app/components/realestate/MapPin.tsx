"use client"

interface MapPinProps {
  id: string
  position: [number, number]
  title: string
  price?: string
  type?: string
  isHovered?: boolean
  onClick?: () => void
  onHover?: (hovered: boolean) => void
}

export default function MapPin({ id, position, title, price, type, isHovered = false, onClick, onHover }: MapPinProps) {
  return (
    <div
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
        isHovered ? "scale-125 z-10" : "hover:scale-110"
      }`}
      style={{
        left: `${position[0]}%`,
        top: `${position[1]}%`,
      }}
      onClick={onClick}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
    >
      <div className={`relative ${isHovered ? "z-20" : ""}`}>
        <div
          className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-xs font-bold text-white transition-colors ${
            isHovered ? "bg-red-600" : "bg-blue-600"
          }`}
        >
          €
        </div>

        {/* Tooltip */}
        {isHovered && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-white rounded-lg shadow-lg border text-sm whitespace-nowrap z-30">
            <div className="font-semibold">{title}</div>
            {price && <div className="text-blue-600">{price}</div>}
            {type && <div className="text-gray-500 text-xs">{type}</div>}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
          </div>
        )}
      </div>
    </div>
  )
}
