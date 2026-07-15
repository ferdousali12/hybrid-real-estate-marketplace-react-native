import React, { useMemo, useState } from "react";
import AuthInput from "../../components/AuthInput";
import SocialAuthButton from "../../components/SocialAuthButton";
import "./login.css";

interface LoginValues {
  email: string;
  password: string;
}

interface LoginErrors {
  email?: string;
  password?: string;
}

const initialState: LoginValues = { email: "", password: "" };

function validate(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  return errors;
}

interface LoginPageProps {
  onSwitch: () => void;
}

function LoginPage({ onSwitch }: LoginPageProps) {
  const [values, setValues] = useState<LoginValues>(initialState);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name as keyof LoginErrors]) {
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
              placeholder="Enter password"
              autoComplete="current-password"
            />

            <div className="form-footer">
              <button
                type="button"
                className="text-link"
                onClick={() => alert("Reset password flow coming soon")}
              >
                Forgot Password?
              </button>
            </div>

            <button className="primary-btn" type="submit" disabled={loading}>
              <span>{loading ? "Logging in…" : "Login"}</span>
            </button>

            <div className="divider">
              <span>Or</span>
            </div>

            <div className="social-row">
              <SocialAuthButton provider="Google" onClick={handleSocialClick} />
            </div>

            {submitted && !loading && !hasErrors && (
              <div className="submit-feedback">
                Success! You are now logged in.
              </div>
            )}
          </form>

          <div className="auth-switch">
            <span>Don't have an account?</span>
            <button type="button" className="link-btn" onClick={onSwitch}>
              Sign Up
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LoginPage;
