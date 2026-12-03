import { Icon } from "@/ui/icons";
import { Button } from "@/ui/primitives/button";

interface PaginationProps {
  page: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  itemLabel: { one: string; other: string };
}

export function Pagination({
  page,
  totalPages,
  totalCount,
  onPageChange,
  itemLabel,
}: PaginationProps) {
  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between gap-2 text-body-md text-muted-foreground"
    >
      <span>
        {totalCount} {totalCount === 1 ? itemLabel.one : itemLabel.other}
      </span>
      <div className="flex items-center gap-2">
        <span>
          Page {page} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <Icon name="previous" />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <Icon name="next" />
        </Button>
      </div>
    </nav>
  );
}
