import { Reveal } from "./ui";

/** Section title with an optional short lede. Left aligned, on the page grid. */
export default function SectionHead({
  id,
  title,
  lede,
  tone = "light",
  aside,
}: {
  id: string;
  title: string;
  lede?: string;
  tone?: "light" | "dark";
  aside?: React.ReactNode;
}) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <h2 id={id} className="display-1 lg:col-span-7">
        {title}
      </h2>
      {(lede || aside) && (
        <div className={`lg:col-span-5 lg:pb-2 ${tone === "dark" ? "text-mist" : "text-slate"}`}>
          {lede && <p className="measure text-[1.0625rem]">{lede}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}
