import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Contact — Signal the Vessel Crew",
    description: "Get in touch with the Vessel crew for inquiries, support, and passage requests",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
