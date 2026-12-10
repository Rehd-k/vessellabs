import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Contact , Vessel Studio",
    description: "Get in touch with Vessel Studio for product questions, support, and partnerships.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
