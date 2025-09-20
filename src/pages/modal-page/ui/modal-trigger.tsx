import { openFormModal } from '@/features/form-modal/helper';
import { Button } from '@/shared/ui/button';

export function ModalTrigger() {
  const openHandler = async () => {
    const data = await openFormModal();
    console.log(data);
  };
  return <Button onClick={openHandler}>모달 열기</Button>;
}
