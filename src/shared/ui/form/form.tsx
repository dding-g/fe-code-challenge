import { cn } from '@/lib/utils';

type Props = {
  className?: string;
  onSubmit: (data: unknown) => void;
  children: React.ReactNode;
};
export function Form({ className, onSubmit, children }: Props) {
  return (
    <form
      className={cn('flex flex-col gap-2', className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e.target);
      }}
    >
      {children}
    </form>
  );
}
