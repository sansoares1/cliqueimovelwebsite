"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { PropertyCard } from "../../components/realestate/PropertyCard"
import { DevelopmentCard } from "../../components/realestate/DevelopmentCard"
import { getPropertyById, getDevelopmentBySlug } from "../lib/data/client"

interface FavoriteItem {
  id: string
  type: "resale" | "development" | "unit"
  addedAt: string
  unitId?: string
}

interface FavoriteCollections {
  resale: FavoriteItem[]
  projectUnits: FavoriteItem[]
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteCollections>({
    resale: [],
    projectUnits: [],
  })
  const [activeTab, setActiveTab] = useState<"resale" | "projectUnits">("resale")
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  // Load favorites from localStorage
  useEffect(() => {
    const loadFavorites = () => {
      try {
        const resaleData = localStorage.getItem("fav:resale")
        const projectUnitsData = localStorage.getItem("fav:projectUnits")

        setFavorites({
          resale: resaleData ? JSON.parse(resaleData) : [],
          projectUnits: projectUnitsData ? JSON.parse(projectUnitsData) : [],
        })
      } catch (error) {
        console.error("Error loading favorites:", error)
        setFavorites({ resale: [], projectUnits: [] })
      } finally {
        setLoading(false)
      }
    }

    loadFavorites()
  }, [])

  // Save favorites to localStorage
  const saveFavorites = (newFavorites: FavoriteCollections) => {
    try {
      localStorage.setItem("fav:resale", JSON.stringify(newFavorites.resale))
      localStorage.setItem("fav:projectUnits", JSON.stringify(newFavorites.projectUnits))
      setFavorites(newFavorites)
    } catch (error) {
      console.error("Error saving favorites:", error)
    }
  }

  // Remove single item
  const removeItem = (itemId: string, collection: "resale" | "projectUnits") => {
    const newFavorites = {
      ...favorites,
      [collection]: favorites[collection].filter((item) =>
        collection === "projectUnits" ? `${item.id}-${item.unitId}` !== itemId : item.id !== itemId,
      ),
    }
    saveFavorites(newFavorites)

    // Remove from selection if it was selected
    const newSelected = new Set(selectedItems)
    newSelected.delete(itemId)
    setSelectedItems(newSelected)
  }

  // Remove multiple selected items
  const removeSelected = () => {
    if (selectedItems.size === 0) return

    const newFavorites = {
      ...favorites,
      [activeTab]: favorites[activeTab].filter((item) => {
        const itemKey = activeTab === "projectUnits" ? `${item.id}-${item.unitId}` : item.id
        return !selectedItems.has(itemKey)
      }),
    }
    saveFavorites(newFavorites)
    setSelectedItems(new Set())
  }

  // Toggle item selection
  const toggleSelection = (itemId: string) => {
    const newSelected = new Set(selectedItems)
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId)
    } else {
      newSelected.add(itemId)
    }
    setSelectedItems(newSelected)
  }

  // Select all items in current tab
  const selectAll = () => {
    const allIds = favorites[activeTab].map((item) =>
      activeTab === "projectUnits" ? `${item.id}-${item.unitId}` : item.id,
    )
    setSelectedItems(new Set(allIds))
  }

  // Clear all selections
  const clearSelection = () => {
    setSelectedItems(new Set())
  }

  // Get property/development data for rendering
  const getItemData = (item: FavoriteItem) => {
    if (item.type === "resale") {
      return getPropertyById(item.id)
    } else if (item.type === "development" || item.type === "unit") {
      return getDevelopmentBySlug(item.id)
    }
    return null
  }

  const currentFavorites = favorites[activeTab]
  const hasSelection = selectedItems.size > 0

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Favorites</h1>
            <p className="text-gray-600 mt-1">Properties and developments you've saved for later</p>
          </div>

          {currentFavorites.length > 0 && (
            <div className="flex items-center gap-3">
              {hasSelection && (
                <>
                  <span className="text-sm text-gray-600">{selectedItems.size} selected</span>
                  <button
                    onClick={removeSelected}
                    className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                  >
                    Remove Selected
                  </button>
                  <button
                    onClick={clearSelection}
                    className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    Clear Selection
                  </button>
                </>
              )}

              {!hasSelection && currentFavorites.length > 1 && (
                <button
                  onClick={selectAll}
                  className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Select All
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => {
              setActiveTab("resale")
              setSelectedItems(new Set())
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "resale" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Resale Properties ({favorites.resale.length})
          </button>
          <button
            onClick={() => {
              setActiveTab("projectUnits")
              setSelectedItems(new Set())
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "projectUnits" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Project Units ({favorites.projectUnits.length})
          </button>
        </div>

        {/* Content */}
        {currentFavorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No {activeTab === "resale" ? "properties" : "project units"} saved yet
            </h3>
            <p className="text-gray-600 mb-8">
              Start exploring and save your favorite {activeTab === "resale" ? "properties" : "developments"} to see
              them here.
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explore Properties
            </Link>
          </div>
        ) : (
          <>
            {/* Action Bar */}
            {currentFavorites.length > 1 && (
              <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-lg border">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">
                    {currentFavorites.length} {activeTab === "resale" ? "properties" : "units"} saved
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {hasSelection && selectedItems.size > 1 && (
                    <button
                      onClick={() => {
                        /* Future: Compare functionality */
                      }}
                      className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
                      disabled
                    >
                      Compare ({selectedItems.size})
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentFavorites.map((item) => {
                const itemData = getItemData(item)
                const itemKey = activeTab === "projectUnits" ? `${item.id}-${item.unitId}` : item.id
                const isSelected = selectedItems.has(itemKey)

                if (!itemData) {
                  return (
                    <div key={itemKey} className="bg-white rounded-xl border p-6 text-center">
                      <p className="text-gray-500">Property no longer available</p>
                      <button
                        onClick={() => removeItem(itemKey, activeTab)}
                        className="mt-2 text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove from favorites
                      </button>
                    </div>
                  )
                }

                return (
                  <div key={itemKey} className="relative">
                    {/* Selection Checkbox */}
                    <div className="absolute top-4 left-4 z-10">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelection(itemKey)}
                        className="w-5 h-5 text-blue-600 bg-white border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      />
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(itemKey, activeTab)}
                      className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors"
                      title="Remove from favorites"
                    >
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>

                    {/* Card Content */}
                    {activeTab === "resale" ? (
                      <PropertyCard property={itemData} />
                    ) : (
                      <DevelopmentCard development={itemData} />
                    )}

                    {/* Added Date */}
                    <div className="mt-2 text-xs text-gray-500 text-center">
                      Added {new Date(item.addedAt).toLocaleDateString()}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
