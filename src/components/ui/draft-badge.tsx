type DraftBadgeProps = {
  isDraft?: boolean;
  label: string;
};

export const DraftBadge = ({ isDraft, label }: DraftBadgeProps) =>
  isDraft ? (
    <span className="inline-block shrink-0 border border-dashed border-bronze px-2 py-0.5 font-sans text-sm tracking-normal whitespace-nowrap text-bronze">
      {label}
    </span>
  ) : null;
