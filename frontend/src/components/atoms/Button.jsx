import './Button.scss';

export default function Button({ label, variant, onClick }) {
  return (
    <button className={`btn ${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
