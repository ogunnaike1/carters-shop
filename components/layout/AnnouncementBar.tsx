import { site } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="meta flex h-[34px] items-center justify-center bg-sand px-4 text-center text-[11px] text-bucktrout md:h-9 md:text-xs">
      {site.announcement}
    </div>
  );
}
