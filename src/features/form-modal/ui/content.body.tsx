import { Form } from '@/features/form';

type Props = {
  onSubmit: (data: unknown) => void;
};
export function ContentBody({ onSubmit }: Props) {
  return (
    <Form.Root onSubmit={onSubmit}>
      <Form.Container label="이름/닉네임">
        <Form.Input name="name" />
      </Form.Container>
      <Form.Container label="이메일">
        <Form.Input name="email" />
      </Form.Container>
      <Form.Container label="FE 경력 연차">
        <Form.Input name="experience" />
      </Form.Container>
      <Form.Container label="Github 링크(선택)">
        <Form.Input name="github" />
      </Form.Container>
    </Form.Root>
  );
}
