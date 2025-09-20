import { Button } from '@/shared/ui/button';

type Props = {
  onCancel: () => void;
};
export default function ContentFooter({ onCancel }: Props) {
  return (
    <div className="flex justify-end items-center gap-2">
      <Button variant="outline" onClick={onCancel} type="button">
        취소
      </Button>
      <Button className="bg-blue-600 text-white" type="submit">
        제출하기
      </Button>
    </div>
  );
}
