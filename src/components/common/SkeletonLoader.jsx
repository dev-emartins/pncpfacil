import { SkeletonGrid } from "@/components/ui"

function SkeletonLoader({ count = 6 }) {
  return <SkeletonGrid count={count} />
}

export default SkeletonLoader
