import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Privacy Policy , Vessel",
    description: "Read our privacy policy to understand how Vessel protects your data",
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
    return children;
}
