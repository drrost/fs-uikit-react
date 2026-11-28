export interface DeleteDialogProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onClose: () => void;
}
export declare function DeleteDialog({ title, message, onConfirm, onClose, }: DeleteDialogProps): import("react/jsx-runtime").JSX.Element;
