import './Headline.scss';

export default function Headline({ children, level = 2, variant }) {

    const renderHeading = () => {
        switch (level) {
            case 1:
                return <h1 className={variant}>{children}</h1>;
            case 2:
                return <h2 className={variant}>{children}</h2>;
            case 3:
                return <h3 className={variant}>{children}</h3>;
            case 4:
                return <h4 className={variant}>{children}</h4>;
            case 5:
                return <h5 className={variant}>{children}</h5>;
            case 6:
                return <h6 className={variant}>{children}</h6>;
            default:
                return <span className={variant}>{children}</span>;
        }
    };

    return renderHeading();
}