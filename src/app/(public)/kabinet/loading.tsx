import { Spinner } from "@/components/ui/spinner";

export default function KabinetIndexLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Spinner className="size-12" />
    </div>
  );
}
