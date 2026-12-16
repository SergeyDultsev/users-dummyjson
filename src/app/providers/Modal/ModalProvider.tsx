import {
    useCallback,
    useMemo,
    useState,
} from "react";
import { ModalContext, type tModalContext } from "./ModalContext";

type tModalProviderProps = {
    children: React.ReactNode;
};

export const ModalProvider: React.FC<tModalProviderProps> = ({ children }) => {
    const [isOpen, setOpen] = useState<React.ReactNode | null>(null);

    const openModal = useCallback((modal: React.ReactNode) => {
        document.body.classList.add('no-scroll');
        setOpen(modal);
    }, []);

    const closeModal = useCallback(() => {
        document.body.classList.remove('no-scroll');
        setOpen(null);
    }, []);

    const value = useMemo<tModalContext>(() => ({
        isOpen,
        openModal,
        closeModal,
    }), [isOpen, openModal, closeModal]);

    return (
        <ModalContext.Provider value={value}>
            {children}

            {isOpen && (
                <div
                    className={'modal-overlay'}
                    onClick={closeModal}
                >
                    <div onClick={(e) => e.stopPropagation()}>
                        {isOpen}
                    </div>
                </div>
            )}
        </ModalContext.Provider>
    );
}