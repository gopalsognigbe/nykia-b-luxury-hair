// Component: Stats Card — Admin Dashboard

interface StatsCardProps {
  label: string;
  value: string | number;
}

export default function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div className="rounded-lg bg-surface-container-lowest p-gutter shadow-ambient">
      <p className="font-body text-label-md uppercase text-on-surface-variant">
        {label}
      </p>
      <p className="font-headline text-headline-sm text-primary">{value}</p>
    </div>
  );
}
