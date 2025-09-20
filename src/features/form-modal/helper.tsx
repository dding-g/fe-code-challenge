import { overlay } from 'overlay-kit';
import { FormModal } from '.';

export function openFormModal() {
  return new Promise<unknown | null>((resolve) => {
    overlay.open(({ isOpen, close }) => {
      const handleCancel = () => {
        resolve(null);
        close();
      };
      const handleSubmit = (data: unknown) => {
        resolve(data);
        close();
      };
      return (
        <FormModal isOpen={isOpen} close={handleCancel} onSubmit={handleSubmit} />
      );
    });
  });
}
