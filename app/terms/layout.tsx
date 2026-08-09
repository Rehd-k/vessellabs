import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Terms of Service — Vessel",
    description: "Review the terms and conditions governing the use of Vessel services",
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
    return children;
}
