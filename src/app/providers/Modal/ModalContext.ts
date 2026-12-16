import { createContext, type ReactNode } from "react";

export type tModalContext = {
    isOpen: ReactNode | null;
    openModal: (modal: ReactNode) => void;
    closeModal: () => void;
};

export const ModalContext = createContext<tModalContext | null>(null);