import Link from "next/link";
import { profile } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer data-theme="dark" className="bg-ink text-mist">
      <div className="frame ui flex flex-wrap items-center justify-between gap-4 border-t border-ink-line py-8 text-[0.875rem]">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed and built in {profile.location.split(",")[0]}.
        </p>
        <Link href="/#top" className="link text-paper">
          Back to top
        </Link>
      </div>
    </footer>
  );
}
