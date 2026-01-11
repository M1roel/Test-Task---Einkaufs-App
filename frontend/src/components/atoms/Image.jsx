import './Image.scss';

export default function Image({ src, alt, variant = 'default' }) {

    return <img className={`img ${variant}`} src={src} alt={alt} />;
}