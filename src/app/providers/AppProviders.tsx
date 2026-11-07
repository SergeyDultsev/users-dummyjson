import * as React from "react";

import { BrowserRouter } from 'react-router-dom';
import QueryProvider from "@app/providers/QueryProvider.tsx";
import { ModalProvider } from "@app/providers/ModalProvider.tsx";

const AppProviders = ({ children }: { children: React.ReactNode }) => (
    <BrowserRouter basename="/">
        <ModalProvider>
            <QueryProvider>
                {children}
            </QueryProvider>
        </ModalProvider>
    </BrowserRouter>
)

export default AppProviders;