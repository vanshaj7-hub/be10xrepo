import { cn } from "@/lib/utils";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-ink-soft", className)}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-line bg-white/90 px-3.5 text-ink outline-none transition placeholder:text-muted/70 focus:border-mint focus:ring-4 focus:ring-mint/15",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-xl border border-line bg-white/90 px-3.5 py-3 text-ink outline-none transition placeholder:text-muted/70 focus:border-mint focus:ring-4 focus:ring-mint/15",
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-line bg-white/90 px-3.5 text-ink outline-none transition focus:border-mint focus:ring-4 focus:ring-mint/15",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
