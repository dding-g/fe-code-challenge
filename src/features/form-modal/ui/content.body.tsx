import { Form } from '@/features/form';

type Props = {
  errors: Record<string, string>;
};

const ERROR_ID = {
  name: 'error-name',
  email: 'error-email',
  experience: 'error-experience',
  github: 'error-github',
};

export function ContentBody({ errors }: Props) {
  return (
    <>
      <Form.Container label="이름/닉네임">
        <Form.Input
          name="name"
          required
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? ERROR_ID.name : undefined}
        />
        {errors.name ? (
          <p
            id={ERROR_ID.name}
            role="alert"
            className="mt-1 text-sm text-red-600"
          >
            {errors.name}
          </p>
        ) : null}
      </Form.Container>

      <Form.Container label="이메일">
        <Form.Input
          name="email"
          type="email"
          required
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? ERROR_ID.email : undefined}
        />
        {errors.email ? (
          <p
            id={ERROR_ID.email}
            role="alert"
            className="mt-1 text-sm text-red-600"
          >
            {errors.email}
          </p>
        ) : null}
      </Form.Container>

      <Form.Container label="FE 경력 연차">
        <Form.Input name="experience" />
      </Form.Container>

      <Form.Container label="Github 링크(선택)">
        <Form.Input name="github" />
      </Form.Container>
    </>
  );
}
