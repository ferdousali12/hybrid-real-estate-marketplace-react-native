import React from "react";

const icons = {
  person: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12Zm0 2.4c-3.3 0-9.6 1.7-9.6 4.8v1.2h19.2v-1.2c0-3.1-6.3-4.8-9.6-4.8Z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6.5v11c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5v-11c0-.83-.67-1.5-1.5-1.5h-13C4.67 5 4 5.67 4 6.5Zm1.5-.5h13l-6.5 5.1L5.5 6Zm0 11v-9.2l5.53 4.34a1.5 1.5 0 0 0 1.94 0L18.5 8.3V17H5.5Z" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 9h-1V7a4 4 0 1 0-8 0v2H7c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-8c0-1.1-.9-2-2-2Zm-6 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm3-8H8V7a3 3 0 0 1 6 0v2Z" />
    </svg>
  ),
};

interface AuthInputProps {
  label: string;
  icon: keyof typeof icons;
  type?: string;
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}

function AuthInput({
  label,
  icon,
  type = "text",
  name,
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
}: AuthInputProps) {
  return (
    <div className={`auth-field ${error ? "invalid" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <div className="auth-input-wrap">
        <span className="auth-icon">{icons[icon] || icons.email}</span>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default AuthInput;
