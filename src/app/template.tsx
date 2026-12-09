/** Har page change par halka sa fade + slide (smooth page transition). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
