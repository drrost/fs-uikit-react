import React from 'react';
import {useModal} from './useModal';
import ModalPopupV2 from './ModalPopupV2';

/**
 * Container component that renders the current modal based on the ModalContext state
 */
export const ModalContainer: React.FC = () => {
  const { isOpen, title, size, content, closeModal } = useModal();

  if (!isOpen) {
    return null;
  }

  return (
    <ModalPopupV2
      title={title}
      size={size}
      onClose={closeModal}
      content={content}
    />
  );
};

export default ModalContainer;
