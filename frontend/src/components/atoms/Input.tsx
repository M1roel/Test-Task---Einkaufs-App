import './Input.scss';

type InputProps = {
  type?: string;
  placeholder?: string;
  variant?: string;
};

export default function Input({
  type = 'text',
  placeholder = '',
  variant,
}: InputProps) {
  return (
    <input
      className={`input ${variant}`}
      type={type}
      placeholder={placeholder}
    />
  );
}
