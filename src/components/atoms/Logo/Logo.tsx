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
export const Logo = ({
  className = '',
  alt = 'Logo',
  onClick,
  image,
  ...props
}: LogoProps) => {
  const baseClass = 'fs-logo';

  const logoClasses = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={logoClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {/* Render image if provided, otherwise render default SVG */}
      {image ? (
        <img
          src={image}
          alt={alt}
          width="40"
          height="40"
        />
      ) : (
        <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.5 0.5C26.8888 0.5 34.5 8.11116 34.5 17.5C34.5 26.8888 26.8888 34.5 17.5 34.5C8.11116 34.5 0.5 26.8888 0.5 17.5C0.5 8.11116 8.11116 0.5 17.5 0.5ZM17.125 4.66016C16.7253 5.09065 16.1344 5.82642 15.6406 6.65918C15.156 7.47656 14.7188 8.4626 14.7188 9.37109L14.7295 10.2168C14.7734 12.6306 14.948 18.3553 15.0527 21.6328H12.3223C12.6795 19.6032 12.9244 16.7728 12.5938 14.2148C12.235 11.4396 11.1608 8.73091 8.53223 8.01367L7.90039 7.8418V26.4795H14.8594C14.9507 26.7062 15.0725 26.9591 15.2031 27.2061C15.43 27.6349 15.7138 28.1179 15.9883 28.5684C16.5378 29.4701 17.0662 30.2638 17.0752 30.2773L17.9912 31.6514V30.1465C18.1662 29.8807 18.5841 29.2409 19.0107 28.54C19.2828 28.0932 19.5626 27.6158 19.7861 27.1924C19.914 26.9502 20.0333 26.7024 20.123 26.4795H27.082V7.8418L26.4502 8.01367C23.8215 8.73073 22.7477 11.4395 22.3887 14.2148C22.0578 16.7728 22.3019 19.6031 22.6592 21.6328H19.9297C20.0502 17.8616 20.2636 10.8506 20.2637 9.37109C20.2637 8.4629 19.8263 7.47749 19.3418 6.66016C18.848 5.82726 18.2573 5.09094 17.8574 4.66016L17.4912 4.26465L17.125 4.66016Z" fill="white" stroke="white"/>
        </svg>
      )}
    </div>
  );
};

export default Logo;
