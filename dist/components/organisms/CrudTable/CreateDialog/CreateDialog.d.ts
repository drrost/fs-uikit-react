import type { ReactNode } from 'react';
export interface CreateDialogComponentProps {
    onClose: () => void;
}
export interface CreateDialogProps extends CreateDialogComponentProps {
    title: string;
    children: ReactNode;
    onConfirm: () => void;
    confirmDisabled?: boolean;
    confirmLoading?: boolean;
}
export declare function CreateDialog({ title, children, onConfirm, onClose, confirmDisabled, confirmLoading, }: CreateDialogProps): import("react/jsx-runtime").JSX.Element;
