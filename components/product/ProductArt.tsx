import type { Product } from "@/data/types";

/** Placeholder product silhouette from the approved design, shown until real product photography exists. */
export function ProductArt({ art }: { art: Product["art"] }) {
  const { kind, c1, c2 } = art;
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-end pb-[17%]">
      {kind === "vase" && (<><div style={{ width: "14%", height: "13%", background: c1, borderRadius: "5px 5px 0 0" }} /><div style={{ width: "40%", height: "34%", background: c1, borderRadius: "50% 50% 46% 46%/58% 58% 42% 42%" }} /></>)}
      {kind === "bowl" && <div style={{ width: "56%", height: "17%", background: c1, borderRadius: "4px 4px 120px 120px/4px 4px 100px 100px", borderTop: `5px solid ${c2}` }} />}
      {kind === "lamp" && (<><div style={{ width: "34%", height: "22%", background: c2, clipPath: "polygon(14% 0,86% 0,100% 100%,0 100%)" }} /><div style={{ width: "3%", height: "25%", background: c1 }} /><div style={{ width: "20%", height: "4%", background: c1, borderRadius: "50%" }} /></>)}
      {kind === "pillow" && <div style={{ width: "54%", aspectRatio: "1/1", background: c1, borderRadius: "15%", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.35)" }} />}
      {kind === "mirror" && <div style={{ width: "36%", height: "52%", background: "#EDE8E5", border: `7px solid ${c1}`, borderRadius: "999px 999px 4px 4px" }} />}
      {kind === "tray" && <div style={{ width: "62%", height: "9%", background: c1, borderRadius: 4 }} />}
      {kind === "rug" && <div style={{ width: "64%", height: "30%", background: c1, borderRadius: 3, boxShadow: `inset 0 0 0 6px ${c2}` }} />}
      {kind === "clock" && <div style={{ width: "44%", aspectRatio: "1/1", background: "#EDE8E5", border: `6px solid ${c1}`, borderRadius: "50%" }} />}
      <div className="relative -z-10 -mt-[1%] h-[3%] w-1/2 rounded-full bg-bucktrout/[0.13]" />
    </div>
  );
}
