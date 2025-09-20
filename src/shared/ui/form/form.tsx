import { cn } from '@/lib/utils';

type Props = {
  className?: string;
  onSubmit: (data: unknown) => void;
  children: React.ReactNode;
};
export function Form({ className, onSubmit, children }: Props) {
  return (
    <form
      className={cn('flex flex-col gap-4', className)}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);
        const entries = Object.fromEntries(formData.entries());
        onSubmit(entries);
      }}
    >
      {children}
    </form>
  );
}
