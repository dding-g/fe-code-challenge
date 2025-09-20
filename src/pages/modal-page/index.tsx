import { OverlayProvider } from 'overlay-kit';
import { ModalTrigger } from './ui/modal-trigger';

const ModalFormPage = () => {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <OverlayProvider>
        <ModalTrigger />
      </OverlayProvider>
    </div>
  );
};

export default ModalFormPage;
