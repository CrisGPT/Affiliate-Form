import React, { createContext, useContext, useState, ReactNode } from "react";

interface ModalContextType {
  isAffiliateModalOpen: boolean;
  openAffiliateModal: () => void;
  closeAffiliateModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);

  const openAffiliateModal = () => setIsAffiliateModalOpen(true);
  const closeAffiliateModal = () => setIsAffiliateModalOpen(false);

  return (
    <ModalContext.Provider
      value={{
        isAffiliateModalOpen,
        openAffiliateModal,
        closeAffiliateModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
