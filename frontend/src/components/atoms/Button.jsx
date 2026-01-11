import './Button.scss';

export default function Button({ label = '', variant = '', onClick, type = 'button' }) {
  return (
    <button type={type} className={`btn ${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
