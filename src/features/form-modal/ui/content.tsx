import { ContentBody } from './content.body';
import ContentFooter from './content.footer';

type Props = {
  onSubmit: (data: unknown) => void;
  onCancel: () => void;
};
export function Content({ onSubmit, onCancel }: Props) {
  return (
    <div className="space-y-4">
      <ContentBody onSubmit={onSubmit} />
      <ContentFooter onCancel={onCancel} />
    </div>
  );
}
