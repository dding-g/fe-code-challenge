import { Dialog } from 'radix-ui';

type Props = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: React.ReactNode;
  content: React.ReactNode;
};
export function Modal({ isOpen, onOpenChange, title, content }: Props) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-black/50" />
        <Dialog.Content className="bg-white rounded-2xl border border-gray-100 p-5">
          <Dialog.Title className="text-2xl font-bold p-0 m-0">
            {title}
          </Dialog.Title>
          {content}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
