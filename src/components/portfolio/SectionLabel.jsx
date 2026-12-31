export default function SectionLabel({ index, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="mono-label text-primary">{index}</span>
      <span className="h-px w-8 bg-primary/40" />
      <span className="mono-label">{children}</span>
    </div>
  );
}
