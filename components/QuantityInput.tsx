"use client";

import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface QuantityInputProps {
  value: number;
  onChange: (nextQuantity: number) => void;
  onZeroOrLess?: () => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function QuantityInput({
  value,
  onChange,
  onZeroOrLess,
  min = 1,
  max,
  disabled = false,
  ariaLabel = "數量",
  className,
}: QuantityInputProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const displayValue = draft ?? String(value);

  const clampQuantity = (qty: number): number => {
    const upperBounded = max !== undefined ? Math.min(qty, max) : qty;
    return Math.max(min, upperBounded);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;

    if (raw === "") {
      setDraft("");
      return;
    }

    if (!/^\d+$/.test(raw)) {
      return;
    }

    setDraft(raw);
    const parsed = Number.parseInt(raw, 10);

    if (parsed >= min) {
      const clamped = clampQuantity(parsed);
      if (clamped !== parsed) {
        setDraft(String(clamped));
      }
      onChange(clamped);
    }
  };

  const commitDraft = () => {
    if (draft === null) {
      return;
    }

    const trimmed = draft.trim();
    setDraft(null);

    if (trimmed === "") {
      return;
    }

    const parsed = Number.parseInt(trimmed, 10);
    if (!Number.isFinite(parsed)) {
      return;
    }

    if (parsed <= 0) {
      if (onZeroOrLess) {
        onZeroOrLess();
      } else if (min !== value) {
        onChange(min);
      }
      return;
    }

    const clamped = clampQuantity(parsed);
    if (clamped !== value) {
      onChange(clamped);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitDraft();
    }
  };

  return (
    <Input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      value={displayValue}
      onChange={handleChange}
      onBlur={commitDraft}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn("w-14 text-center tabular-nums", className)}
    />
  );
}
