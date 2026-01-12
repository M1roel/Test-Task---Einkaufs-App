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
      className={variant ? `input input--${variant}` : 'input'}
      type={type}
      placeholder={placeholder}
    />
  );
}
