import type { SortField } from "@/lib/sort-tasks";

interface SortControlsProps {
  onSort: (field: SortField) => void;
}

const options: { field: SortField; label: string }[] = [
  { field: "completeBy", label: "Complete by" },
  { field: "status", label: "Status" },
  { field: "title", label: "Title" },
];

export function SortControls({ onSort }: SortControlsProps) {
  return (
    <div className="mb-4 flex items-center gap-2 text-sm">
      <span className="text-gray-text">Sort by:</span>
      {options.map((option) => (
        <button
          key={option.field}
          type="button"
          onClick={() => onSort(option.field)}
          className="rounded-full border border-blue-primary/30 px-3 py-1 font-medium text-blue-primary transition-colors hover:border-blue-primary hover:bg-blue-primary/10"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
