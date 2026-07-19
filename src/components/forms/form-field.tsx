import { Input, type InputProps } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormFieldProps extends InputProps {
  label: string;
  id: string;
}

/** Label + Input pairing used across every form in the app (shipping,
 * payment, account). Keeping this in one place ensures consistent spacing
 * and accessible label association. */
export function FormField({ label, id, ...inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...inputProps} />
    </div>
  );
}
