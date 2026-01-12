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
    <label className={`checkbox-container ${variant}`}>
      {label}
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="checkmark"></span>
    </label>
  );
}
