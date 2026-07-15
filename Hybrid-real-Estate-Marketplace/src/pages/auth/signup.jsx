import React, { useMemo, useState } from "react";
import AuthInput from "../../components/AuthInput";
import SocialAuthButton from "../../components/SocialAuthButton";
import "./signup.css";

interface SignupValues {
  name: string;
  email: string;
  password: string;
  confirm: string;
}

interface SignupErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

const initialState: SignupValues = {
  name: "",
  email: "",
  password: "",
  confirm: "",
};

function validate(values: SignupValues): SignupErrors {
  const errors: SignupErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim()) {
    errors.name = "Enter your full name";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email";
  }
  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }
  if (!values.confirm) {
    errors.confirm = "Confirm your password";
  } else if (values.confirm !== values.password) {
    errors.confirm = "Passwords do not match";
  }

  return errors;
}

interface SignupPageProps {
  onSwitch: () => void;
}

function SignupPage({ onSwitch }: SignupPageProps) {
  const [values, setValues] = useState<SignupValues>(initialState);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name as keyof SignupErrors]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setLoading(true);
    setSubmitted(false);
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1100);
  };

  const handleSocialClick = () => {
    setLoading(true);
    setSubmitted(false);
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="auth-shell">
      <div className="auth-grid">
        <section className="auth-card">
          <div className="page-intro">
            <span className="brand-label">Estate Market App</span>
            <h1 className="hero-heading">
              Welcome to
              <br />
              Estate Market App
            </h1>
            <p className="page-subtitle">
              Discover your perfect property with AI-powered recommendations and
              virtual tours. Find, compare, and connect with opportunities
              tailored to your vision.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <AuthInput
              label="Full name"
              icon="person"
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Your full name"
              autoComplete="name"
            />

            <AuthInput
              label="Email address"
              icon="email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="name@example.com"
              autoComplete="email"
            />

            <AuthInput
              label="Password"
              icon="lock"
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Create a password"
              autoComplete="new-password"
            />

            <AuthInput
              label="Confirm password"
              icon="lock"
              type="password"
              name="confirm"
              value={values.confirm}
              onChange={handleChange}
              error={errors.confirm}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />

            <button className="primary-btn" type="submit" disabled={loading}>
              <span>{loading ? "Creating account…" : "Sign Up"}</span>
            </button>

            <div className="divider">
              <span>Or</span>
            </div>

            <div className="social-row">
              <SocialAuthButton provider="Google" onClick={handleSocialClick} />
            </div>

            {submitted && !loading && !hasErrors && (
              <div className="submit-feedback">
                Welcome aboard! Your account is being created.
              </div>
            )}
          </form>

          <div className="auth-switch">
            <span>Already have an account?</span>
            <button type="button" className="link-btn" onClick={onSwitch}>
              Login
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SignupPage;
