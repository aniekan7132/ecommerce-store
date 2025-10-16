import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function ProductSkeleton() {
  return (
    <Card className="h-full overflow-hidden">
      <CardContent className="p-4">
        <Skeleton className="aspect-square w-full rounded-lg" />
        <div className="mt-4 space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-24" />
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-10 w-10 rounded-md" />
      </CardFooter>
    </Card>
  )
}
