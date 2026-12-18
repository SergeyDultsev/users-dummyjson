import {
    type FC,
    type ReactNode,
    useCallback, useEffect,
    useMemo,
    useState,
} from "react";
import { ModalContext, type tModalContext } from "./ModalContext";

type tModalProviderProps = {
    children: ReactNode;
};

export const ModalProvider: FC<tModalProviderProps> = ({ children }) => {
    const [isOpen, setOpen] = useState<ReactNode | null>(null);

    const openModal = useCallback((modal: ReactNode) => {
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

    useEffect(() => {
        if (!isOpen) return;

        const escapeKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeModal();
        }

        document.addEventListener('keydown', escapeKeyDown);

        return () => document.removeEventListener('keydown', escapeKeyDown);
    }, [isOpen, closeModal]);

    return (
        <ModalContext.Provider value={value}>
            {children}

            {isOpen && (
                <div
                    className={'modal-overlay'}
                    onClick={closeModal}
                >
                    <div
                        role='dialog'
                        aria-modal='true'
                        onClick={(e) => e.stopPropagation()}
                    >
                        {isOpen}
                    </div>
                </div>
            )}
        </ModalContext.Provider>
    );
}