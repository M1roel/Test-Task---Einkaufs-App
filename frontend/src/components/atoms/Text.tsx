import './Text.scss';

type TextProps = {
  children: React.ReactNode;
  variant?: string;
};

export default function Text({ children, variant = 'primary' }: TextProps) {
  return <p className={variant}>{children}</p>;
}
