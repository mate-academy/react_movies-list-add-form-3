import classNames from 'classnames';
import { forwardRef, InputHTMLAttributes, useState } from 'react';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> & {
  /** form field name (required by react-hook-form) */
  name?: string;
  /** human-readable label (defaults to `name`) */
  label?: string;
  /** validation error message from RHF, if any */
  error?: string;
};

function getRandomDigits() {
  return Math.random().toFixed(16).slice(2);
}

export const TextField = forwardRef<HTMLInputElement, Props>(
  (
    {
      name,
      label = name,
      placeholder = `Enter ${label}`,
      error,
      className,
      ...inputProps
    },
    ref,
  ) => {
    const [id] = useState(() => `${name}-${getRandomDigits()}`);
    const hasError = Boolean(error);

    return (
      <div className="form-control w-full">
        <label htmlFor={id} className="label">
          <span className="label-text">{label}</span>
        </label>

        <input
          id={id}
          name={name}
          ref={ref}
          placeholder={placeholder}
          data-cy={`movie-${name}`}
          className={classNames(
            'input input-bordered w-full',
            { 'input-error': hasError },
            className,
          )}
          {...inputProps}
        />

        {hasError && <p className="mt-1 text-sm text-error">{error}</p>}
      </div>
    );
  },
);

TextField.displayName = 'TextField';
