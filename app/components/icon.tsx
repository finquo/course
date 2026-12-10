export function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className ?? "ic"} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
