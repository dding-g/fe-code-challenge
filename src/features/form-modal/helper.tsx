import { overlay } from 'overlay-kit';
import { FormModal } from '.';

export function openFormModal() {
  return new Promise((resolve) => {
    overlay.open(({ isOpen, close }) => {
      return <FormModal isOpen={isOpen} close={close} onSubmit={resolve} />;
    });
  });
}
