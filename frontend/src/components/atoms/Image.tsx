import './Image.scss';

type ImageProps = {
  src: string;
  alt: string;
  variant?: string;
};

export default function Image({ src, alt, variant = 'default' }: ImageProps) {
  return <img className={`img ${variant}`} src={src} alt={alt} />;
}
