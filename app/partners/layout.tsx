import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Partners — Vessel Fleet Network",
    description: "Discover partnership opportunities with Vessel and navigate industry growth together",
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
    return children;
}
