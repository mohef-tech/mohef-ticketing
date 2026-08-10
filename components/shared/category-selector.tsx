"use client";

import { Laptop, Printer, Wifi, Monitor } from "lucide-react";
import clsx from "clsx";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const categories = [
  {
    value: "PC/Laptop",
    label: "PC / Laptop",
    icon: Laptop,
    color: "text-blue-600",
    active: "border-blue-500 bg-blue-50",
  },
  {
    value: "Printer",
    label: "Printer",
    icon: Printer,
    color: "text-purple-600",
    active: "border-purple-500 bg-purple-50",
  },
  {
    value: "Jaringan",
    label: "Jaringan",
    icon: Wifi,
    color: "text-orange-600",
    active: "border-orange-500 bg-orange-50",
  },
  {
    value: "Sistem",
    label: "Sistem",
    icon: Monitor,
    color: "text-emerald-600",
    active: "border-emerald-500 bg-emerald-50",
  },
];

export function CategorySelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {categories.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={clsx(
              "rounded-xl border p-4 transition-all duration-200 hover:shadow-md",
              value === item.value
                ? item.active
                : "border-slate-200 bg-white hover:border-slate-300",
            )}
          >
            <div className="flex flex-col items-center gap-2">
              <Icon className={clsx("h-8 w-8", item.color)} />

              <span className="text-sm font-semibold">{item.label}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
