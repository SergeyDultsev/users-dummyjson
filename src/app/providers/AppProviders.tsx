import * as React from "react";

import { BrowserRouter } from 'react-router-dom';
import { ModalProvider } from "@app/providers/ModalProvider.tsx";
import QueryProvider from "@app/providers/QueryProvider.tsx";

const AppProviders = ({ children }: { children: React.ReactNode }) => (
    <BrowserRouter basename="/">
        <QueryProvider>
            <ModalProvider>
                    {children}
            </ModalProvider>
        </QueryProvider>
    </BrowserRouter>
)

export default AppProviders;