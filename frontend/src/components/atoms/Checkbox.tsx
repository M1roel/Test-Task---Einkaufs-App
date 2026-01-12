import './Checkbox.scss';

type CheckboxProps = {
  label?: string;
  checked?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant?: string;
};

export default function Checkbox({
  label = '',
  checked = false,
  onChange,
  variant = '',
}: CheckboxProps) {
  return (
    <label className={variant ? `checkbox checkbox--${variant}` : 'checkbox'}>
      {label}
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="checkbox__checkmark"></span>
    </label>
  );
}
