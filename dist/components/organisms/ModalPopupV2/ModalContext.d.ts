import React, { ReactNode } from 'react';
export declare enum ModalSize {
    SMALL = "SMALL",
    BIG = "BIG",
    FULLSCREEN = "FULLSCREEN"
}
export interface ModalContextType {
    isOpen: boolean;
    title: string;
    size: ModalSize;
    content: ReactNode | null;
    openModal: (size: ModalSize, title: string, content: ReactNode) => void;
    closeModal: () => void;
}
export declare const ModalContext: React.Context<ModalContextType>;
interface ModalProviderProps {
    children: ReactNode;
}
export declare const ModalProvider: React.FC<ModalProviderProps>;
export {};
