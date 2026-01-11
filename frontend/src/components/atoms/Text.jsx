import './Text.scss';

export default function Text({ children, variant = 'primary' }) {

    return <p className={variant}>{children}</p>;
}