import { jsx as _jsx } from "react/jsx-runtime";
const ArrowIcon = ({ width = "16", height = "16", className, direction = 'right' }) => {
    // Calculate the transform based on the direction
    let transform = '';
    switch (direction) {
        case 'up':
            transform = 'rotate(-90deg)';
            break;
        case 'down':
            transform = 'rotate(90deg)';
            break;
        case 'left':
            transform = 'rotate(180deg)';
            break;
        case 'right':
        default:
            transform = '';
            break;
    }
    return (_jsx("svg", { width: width, height: height, viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: className, style: { transform }, children: _jsx("path", { d: "M0 6.99999V8.99999H12L6.5 14.5L7.92 15.92L15.84 7.99999L7.92 0.0799866L6.5 1.49999L12 6.99999H0Z", fill: "currentColor" }) }));
};
export default ArrowIcon;
