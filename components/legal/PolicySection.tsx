// Component: Policy Section — Legal pages

interface PolicySectionProps {
  title: string;
  children: React.ReactNode;
}

export default function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <article className="rounded-lg bg-surface-container-low p-gutter">
      <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
        {title}
      </h2>
      <div className="flex flex-col gap-stack-sm font-body text-body-md leading-relaxed text-on-surface [&_li]:list-disc [&_ul]:space-y-stack-sm [&_ul]:pl-stack-md">
        {children}
      </div>
    </article>
  );
}
