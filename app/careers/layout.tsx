import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Careers — Join the Vessel Crew",
    description: "Explore career berths at Vessel, a Nigerian ICT firm building solutions across industries",
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
    return children;
}
