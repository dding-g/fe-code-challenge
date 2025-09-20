import { Label } from '../label';

type Props = {
  label: string;
  children: React.ReactNode;
};
export function LabelForm({ label, children }: Props) {
  return (
    <div className="space-y-2 flex-1">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
