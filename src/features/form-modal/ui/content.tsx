import { ContentBody } from './content.body';
import ContentFooter from './content.footer';
import { Form } from '@/features/form';
import { useA11yForm } from './useA11yForm';

type Props = {
  onSubmit: (data: unknown) => void;
  onCancel: () => void;
};
export function Content({ onSubmit, onCancel }: Props) {
  const { errors, liveRegionRef, handleSubmit } = useA11yForm(onSubmit);

  return (
    <Form.Root onSubmit={handleSubmit}>
      <div className="sr-only" aria-live="assertive" ref={liveRegionRef} />
      <div className="space-y-4">
        <ContentBody errors={errors} />
        <ContentFooter onCancel={onCancel} />
      </div>
    </Form.Root>
  );
}
