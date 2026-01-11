import './Checkbox.scss';

export default function Checkbox({ label = '', checked = false, onChange, variant = '' }) {
    return (
        <label className={`checkbox-container ${variant}`}>
            {label}
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
            />
            <span className="checkmark"></span>
        </label>
    );
}