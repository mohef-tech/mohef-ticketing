"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface StatusSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function StatusSelect({ value, onValueChange, className }: StatusSelectProps) {
  const normalizedStatus = value?.toLowerCase();

  const getStatusStyle = () => {
    switch (normalizedStatus) {
      case "open":
        return "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-400 dark:border-rose-900";
      case "in progress":
      case "proses":
        return "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-900";
      case "resolved":
      case "selesai":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-900";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100";
    }
  };

  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        className={cn(
          "w-[130px] h-8 text-xs font-semibold rounded-full mx-auto shadow-none transition-colors",
          getStatusStyle(),
          className
        )}
      >
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent align="end" className="z-50 bg-popover text-popover-foreground shadow-md border rounded-lg">
        <SelectItem value="Open" className="text-xs font-medium cursor-pointer">
          Open
        </SelectItem>
        <SelectItem value="In Progress" className="text-xs font-medium cursor-pointer">
          In Progress
        </SelectItem>
        <SelectItem value="Resolved" className="text-xs font-medium cursor-pointer">
          Resolved
        </SelectItem>
      </SelectContent>
    </Select>
  );
}