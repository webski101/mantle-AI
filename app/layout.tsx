import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
title: 'Mantle Copilot',
description: 'AI treasury + governance intelligence for Mantle'
};

export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en">
<body>{children}</body>
</html>
);
}
