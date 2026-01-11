export interface LogoProps {
    className?: string;
    /**
     * Optional alt text for the logo
     */
    alt?: string;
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
