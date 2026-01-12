import './Input.scss';

type InputProps = {
  name?: string;
  type?: string;
  placeholder?: string;
  variant?: string;
};

export default function Input({
  name,
  type = 'text',
  placeholder = '',
  variant,
}: InputProps) {
  return (
    <input
      name={name}
      className={`input ${variant}`}
      type={type}
      placeholder={placeholder}
    />
  );
}
