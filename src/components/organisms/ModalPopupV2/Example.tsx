import React from 'react';
import {ModalContainer, ModalProvider, ModalSize, useModal} from './index';

// Example component that uses the modal
const ExampleButton: React.FC = () => {
  const { openModal } = useModal();

  const handleOpenModal = () => {
    openModal(
      ModalSize.SMALL,
      'Example Modal',
      <div>
        <p>This is an example modal content.</p>
        <p>You can put any React component here.</p>
      </div>
    );
  };

  return (
    <button onClick={handleOpenModal}>
      Open Modal
    </button>
  );
};

// Example of how to use the modal system in an application
export const ExampleApp: React.FC = () => {
  return (
    <ModalProvider>
      <div>
        <h1>Modal Example</h1>
        <ExampleButton />
        {/* ModalContainer should be placed at the root level */}
        <ModalContainer />
      </div>
    </ModalProvider>
  );
};

export default ExampleApp;
