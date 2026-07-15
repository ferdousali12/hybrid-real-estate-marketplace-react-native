const providers = {
  Google: {
    label: "Google",
    className: "social-google",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.35 11.1H12v2.8h5.95c-.27 1.55-1.76 4.56-5.95 4.56-3.58 0-6.5-2.97-6.5-6.64s2.92-6.64 6.5-6.64c2.04 0 3.4.87 4.18 1.62l2.85-2.76C17.96 2.45 15.47 1.2 12 1.2 6.07 1.2 1.2 6.05 1.2 12s4.87 10.8 10.8 10.8c6.21 0 10.27-4.32 10.27-10.4 0-.7-.08-1.2-.92-1.5Z" />
      </svg>
    ),
  },
};

interface SocialAuthButtonProps {
  provider: keyof typeof providers;
  onClick: () => void;
}

function SocialAuthButton({ provider, onClick }: SocialAuthButtonProps) {
  const config = providers[provider];

  return (
    <button
      type="button"
      className={`social-btn ${config.className}`}
      onClick={onClick}
    >
      <span className="social-icon">{config.icon}</span>
      <span>Continue with {config.label}</span>
    </button>
  );
}

export default SocialAuthButton;
