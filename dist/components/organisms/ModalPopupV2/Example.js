import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ModalContainer, ModalProvider, ModalSize, useModal } from './index';
// Example component that uses the modal
const ExampleButton = () => {
    const { openModal } = useModal();
    const handleOpenModal = () => {
        openModal(ModalSize.SMALL, 'Example Modal', _jsxs("div", { children: [_jsx("p", { children: "This is an example modal content." }), _jsx("p", { children: "You can put any React component here." })] }));
    };
    return (_jsx("button", { onClick: handleOpenModal, children: "Open Modal" }));
};
// Example of how to use the modal system in an application
export const ExampleApp = () => {
    return (_jsx(ModalProvider, { children: _jsxs("div", { children: [_jsx("h1", { children: "Modal Example" }), _jsx(ExampleButton, {}), _jsx(ModalContainer, {})] }) }));
};
export default ExampleApp;
