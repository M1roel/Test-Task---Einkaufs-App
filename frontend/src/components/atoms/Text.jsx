import './Text.scss';

export default function Text({ children, variant }) {

    const className = variant === 'primary' ? 'secondary' : 'primary';

    return <p className={className}>{children}</p>;
}