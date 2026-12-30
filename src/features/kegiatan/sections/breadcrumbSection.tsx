import { BreadcrumbItemData } from "@/components/ui/breadCrumb";
import { ListBreadcrumb } from "@/components/ui/listBreadCrumb";

export default function BreadcrumbSection({ items }: { items: BreadcrumbItemData[] }) {
  return (
    <section className="@container relative w-full min-h-[10vh] lg:min-h-[15vh] flex flex-col justify-center [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <ListBreadcrumb items={items} />
    </section>
  );
}