import { Dialog } from 'radix-ui';
import { useEffect, useRef } from 'react';

type Props = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: string;
  description?: string;
  content: React.ReactNode;
};
export function Modal({
  isOpen,
  onOpenChange,
  title,
  description,
  content,
}: Props) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      lastActiveRef.current = (document.activeElement as HTMLElement) ?? null;
      document.body.style.overflow = 'hidden';
      setTimeout(() => titleRef.current?.focus(), 0);
    } else {
      document.body.style.overflow = '';
      lastActiveRef.current?.focus?.();
    }
  }, [isOpen]);

  const titleId = 'modal-title';
  const descId = description ? 'modal-desc' : undefined;

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content
          aria-modal
          aria-labelledby={titleId}
          aria-describedby={descId}
          className="fixed left-1/2 top-1/2 z-50 w-[min(90vw,40rem)] max-h-[min(85vh,800px)] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-2xl border border-gray-100 bg-white p-5 shadow-xl outline-none motion-reduce:translate-x-0 motion-reduce:translate-y-0"
        >
          <Dialog.Title
            id={titleId}
            ref={titleRef}
            tabIndex={-1}
            className="text-2xl font-bold p-0 m-0"
          >
            {title}
          </Dialog.Title>
          {description ? (
            <Dialog.Description
              id={descId}
              className="mt-1 text-sm text-gray-500"
            >
              {description}
            </Dialog.Description>
          ) : null}
          {content}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
