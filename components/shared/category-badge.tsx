"use client";

import { Badge } from "@/components/ui/badge";
import {
  Monitor,
  Printer,
  Laptop,
  Wifi,
  Package,
} from "lucide-react";

interface Props {
  category: string;
}

export function CategoryBadge({ category }: Props) {
  const value = category.toLowerCase();

  switch (value) {
    case "sistem":
      return (
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 gap-1.5">
          <Monitor className="w-3.5 h-3.5" />
          Sistem
        </Badge>
      );

    case "printer":
      return (
        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 gap-1.5">
          <Printer className="w-3.5 h-3.5" />
          Printer
        </Badge>
      );

    case "pc/laptop":
      return (
        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 gap-1.5">
          <Laptop className="w-3.5 h-3.5" />
          PC/Laptop
        </Badge>
      );

    case "network":
      return (
        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 gap-1.5">
          <Wifi className="w-3.5 h-3.5" />
          Network
        </Badge>
      );

    default:
      return (
        <Badge variant="secondary" className="gap-1.5">
          <Package className="w-3.5 h-3.5" />
          {category}
        </Badge>
      );
  }
}