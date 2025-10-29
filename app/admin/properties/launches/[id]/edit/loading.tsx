import { LoadingSkeleton } from "@/components/admin/loading-skeleton"

export default function EditLaunchLoading() {
  return (
    <div className="flex flex-1 flex-col min-h-0">
      <div className="flex-1 space-y-6 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <LoadingSkeleton className="h-8 w-64" />
            <LoadingSkeleton className="h-4 w-48" />
          </div>
          <LoadingSkeleton className="h-10 w-24" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <LoadingSkeleton className="h-32 w-full" />
          </div>
          <div className="space-y-4">
            <LoadingSkeleton className="h-32 w-full" />
          </div>
        </div>

        <LoadingSkeleton className="h-40 w-full" />
        <LoadingSkeleton className="h-64 w-full" />
        <LoadingSkeleton className="h-32 w-full" />

        <div className="flex justify-end gap-4">
          <LoadingSkeleton className="h-10 w-24" />
          <LoadingSkeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  )
}
