export function PrivateAmount({
  value,
  hidden,
  className = "",
}: {
  value: string;
  hidden: boolean;
  className?: string;
}) {
  return (
    <span className={className}>
      <span
        aria-hidden={hidden}
        className={`inline-block transition-[filter,opacity] duration-200 ${
          hidden ? "opacity-75 blur-md select-none" : "blur-0 opacity-100"
        }`}
      >
        {value}
      </span>
      {hidden && <span className="sr-only">Balance hidden</span>}
    </span>
  );
}
