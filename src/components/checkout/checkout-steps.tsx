import { cn } from "@/lib/utils";
import type { CheckoutStep } from "@/types";

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: "shipping", label: "Shipping" },
  { id: "delivery", label: "Delivery" },
  { id: "payment", label: "Payment" },
];

export function CheckoutSteps({ currentStep }: { currentStep: CheckoutStep }) {
  const currentIndex = STEPS.findIndex((step) => step.id === currentStep);

  return (
    <ol className="flex items-center gap-3" aria-label="Checkout progress">
      {STEPS.map((step, index) => (
        <li key={step.id} className="flex items-center gap-3">
          <span
            className={cn(
              "label-tracking text-xs",
              index <= currentIndex ? "text-primary" : "text-on-surface-variant"
            )}
            aria-current={step.id === currentStep ? "step" : undefined}
          >
            {step.label}
          </span>
          {index < STEPS.length - 1 && (
            <span className="bg-outline-variant h-px w-10" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
