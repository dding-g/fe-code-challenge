import { useMemo, useRef, useState } from 'react';

type Errors = Record<string, string>;

export function useA11yForm(onValid: (data: any) => void) {
  const [errors, setErrors] = useState<Errors>({});
  const liveRegionRef = useRef<HTMLDivElement | null>(null);

  const validate = (data: any): Errors => {
    const next: Errors = {};
    if (!data?.name) next.name = '이름/닉네임을 입력해주세요.';
    if (!data?.email) next.email = '이메일을 입력해주세요.';
    else if (
      typeof data.email === 'string' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {
      next.email = '올바른 이메일 형식이 아닙니다.';
    }
    return next;
  };

  const announce = (message: string) => {
    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = '';
      setTimeout(() => {
        if (liveRegionRef.current) liveRegionRef.current.textContent = message;
      }, 0);
    }
  };

  const focusFirstInvalid = (nextErrors: Errors) => {
    const firstKey = Object.keys(nextErrors)[0];
    if (!firstKey) return;
    const el = document.querySelector<HTMLInputElement>(
      `input[name="${firstKey}"]`,
    );
    el?.focus();
    announce(nextErrors[firstKey]);
  };

  const handleSubmit = (data: any) => {
    const next = validate(data);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      focusFirstInvalid(next);
      return;
    }
    onValid(data);
  };

  return { errors, liveRegionRef, handleSubmit };
}
