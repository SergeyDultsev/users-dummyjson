import { useContext } from "react";
import { ModalContext } from "@app/providers/ModalProvider.tsx";

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) return null;
    return context;
};