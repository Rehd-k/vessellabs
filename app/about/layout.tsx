import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "About Vessel Studio — Vessel",
    description: "Vessel is a Nigerian ICT firm delivering industry solutions — software fleets, systems, and integration. Meet the crew.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
