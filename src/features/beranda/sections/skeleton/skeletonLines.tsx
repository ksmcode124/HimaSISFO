import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonLines({
  lines = 3,
  className = "",
  lineClassName = "",
}: {
  lines?: number;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          key={i}
          className={`h-3.5 ${i === lines - 1 ? "w-3/4" : "w-full"} ${lineClassName}`}
        />
      ))}
    </div>
  );
}
