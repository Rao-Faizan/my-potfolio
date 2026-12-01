import Link from "next/link";

export default function NotFound() {
  return (
    <section data-theme="dark" className="grid min-h-[calc(100svh-5.5rem)] place-items-center bg-ink px-4 pt-16 text-center text-paper">
      <div>
        <p className="ui text-[0.9375rem] font-semibold text-mist">404</p>
        <h1 className="display-1 mt-3">This page isn&apos;t here.</h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-mist">The link may be old, or the page may have moved. The home page lists everything on this site.</p>
        <Link href="/" className="btn btn-light mt-8">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
