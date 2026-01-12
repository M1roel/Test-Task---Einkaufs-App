import './Button.scss';

type ButtonProps = {
  children: React.ReactNode;
  variant?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
};

export default function Button({
  children,
  variant = '',
  onClick,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      className={variant ? `button button--${variant}` : 'button'}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
