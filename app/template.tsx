/** Re-mounts on every navigation, so each page fades in. Pure CSS: no wait for JavaScript. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
