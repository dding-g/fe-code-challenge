import { Modal } from '@/shared/ui/modal';
import { Content } from './ui/content';
// import { ContentTitle } from './ui/content.title';

type Props = {
  isOpen: boolean;
  close: () => void;
  onSubmit: (data: unknown) => void;
};
export function FormModal({ isOpen, close, onSubmit }: Props) {
  const onSubmitHandler = (data: unknown) => {
    onSubmit(data);
    close();
  };
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={close}
      title={'신청 폼'}
      description={'간단한 정보를 입력해주세요'}
      content={<Content onSubmit={onSubmitHandler} onCancel={close} />}
    />
  );
}
