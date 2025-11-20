import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  type?: "supplier" | "contract";
}

export function StatusBadge({ status, type = "supplier" }: StatusBadgeProps) {
  const getStatusConfig = () => {
    if (type === "supplier") {
      switch (status) {
        case "pending":
          return {
            label: "待审核",
            className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
          };
        case "approved":
          return {
            label: "已通过",
            className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
          };
        case "rejected":
          return {
            label: "已拒绝",
            className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
          };
        default:
          return { label: status, className: "" };
      }
    } else {
      switch (status) {
        case "active":
          return {
            label: "生效中",
            className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
          };
        case "expiring":
          return {
            label: "即将到期",
            className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
          };
        case "expired":
          return {
            label: "已过期",
            className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
          };
        default:
          return { label: status, className: "" };
      }
    }
  };

  const config = getStatusConfig();

  return (
    <Badge
      variant="secondary"
      className={cn("font-medium", config.className)}
      data-testid={`badge-status-${status}`}
    >
      {config.label}
    </Badge>
  );
}
