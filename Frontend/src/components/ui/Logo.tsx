export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`f-logo inline-block font-extrabold italic leading-none tracking-[-0.03em] ${className}`}
    >
      Mono
    </span>
  );
}
