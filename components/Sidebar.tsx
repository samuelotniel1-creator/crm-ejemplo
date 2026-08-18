import Link from "next/link";
import { UsersThree } from "@phosphor-icons/react/dist/ssr";

export function Sidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-neutral-200 bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-neutral-200 px-6">
        <UsersThree size={22} weight="bold" className="text-neutral-900" />
        <span className="font-semibold text-neutral-900">CRM Leads</span>
      </div>
      <nav className="flex flex-col gap-1 p-3">
        <Link
          href="/leads"
          className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
        >
          Leads
        </Link>
      </nav>
    </aside>
  );
}
