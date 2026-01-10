import './Logo.module.css';
export interface LogoProps {
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Optional alt text for the logo
     */
    alt?: string;
    /**
     * Optional onClick handler
     */
    onClick?: () => void;
    /**
     * Optional image source for the logo
     * If not provided, a default SVG logo will be used
     */
    image?: string;
}
/**
 * Logo component with fixed dimensions of 40x40 pixels
 */
export declare const Logo: ({ className, alt, onClick, image, ...props }: LogoProps) => import("react/jsx-runtime").JSX.Element;
export default Logo;
