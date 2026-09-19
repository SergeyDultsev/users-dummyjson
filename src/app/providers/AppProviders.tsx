import * as React from "react";

import { BrowserRouter } from 'react-router-dom';
import QueryProvider from "@app/providers/QueryProvider.tsx";

const AppProviders = ({ children }: { children: React.ReactNode }) => (
    <BrowserRouter basename="/">
        <QueryProvider>
            {children}
        </QueryProvider>
    </BrowserRouter>
)

export default AppProviders;