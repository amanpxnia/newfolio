/** Animated rainbow text for Aman's name. Static gradient for reduced-motion users. */
export default function Rainbow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`rainbow ${className}`}>{children}</span>;
}
