import './Input.scss';

export default function Input({ type = 'text', placeholder = '', variant }) {
    return <input className={`input ${variant}`} type={type} placeholder={placeholder} />;
}