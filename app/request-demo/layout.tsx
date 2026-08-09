import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: "Request Passage — Vessel Fleet Demos",
    description: "Request passage and a personalized walkthrough of the Vessel fleet — Helty, Avira Suite, Shelf Sense, Super Staff, and more.",
};

export default function RequestDemoLayout({ children }: { children: React.ReactNode }) {
    return children;
}
