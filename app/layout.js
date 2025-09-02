'use client';

import React from 'react';
import { ConfigProvider } from 'antd';
import 'antd/dist/reset.css';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider>{children}</ConfigProvider>
      </body>
    </html>
  );
}
