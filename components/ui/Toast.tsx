// Component: Toast — UI feedback

interface ToastProps {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: ToastProps) {
  function cn(...classes: (string | false | undefined)[]) {
    return classes.filter(Boolean).join(" ");
  }

  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed bottom-stack-lg left-1/2 z-[100] -translate-x-1/2",
        "rounded bg-primary px-gutter py-stack-sm shadow-ambient",
        "font-body text-label-md text-on-primary transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-stack-sm opacity-0",
      )}
    >
      {message}
    </div>
  );
}
