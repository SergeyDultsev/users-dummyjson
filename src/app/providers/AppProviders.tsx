import type { ReactNode } from "react";

import { BrowserRouter } from 'react-router-dom';
import { ModalProvider } from "@app/providers/Modal";
import QueryProvider from "@app/providers/QueryProvider.tsx";

const AppProviders = ({ children }: { children: ReactNode }) => (
    <BrowserRouter basename="/">
        <QueryProvider>
            <ModalProvider>
                {children}
            </ModalProvider>
        </QueryProvider>
    </BrowserRouter>
)

export default AppProviders;