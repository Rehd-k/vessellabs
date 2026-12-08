import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createEnquiry } from '@/lib/commerce/enquiries';
import { isDatabaseConfigured } from '@/prisma/db';

interface ContactRequestBody {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactRequestBody = await request.json();
    const { name, email, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'Name, email, subject, and message are required.' }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const notificationEmail = process.env.DEMO_NOTIFICATION_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (!process.env.RESEND_API_KEY || !notificationEmail || !fromEmail) {
      console.error('Missing email configuration: RESEND_API_KEY, DEMO_NOTIFICATION_EMAIL, or RESEND_FROM_EMAIL');
      return NextResponse.json(
        { error: 'Email service is not configured. Please try again later.' },
        { status: 503 }
      );
    }

    if (isDatabaseConfigured()) {
      try {
        const source =
          subject.toLowerCase().includes('consultation') ||
          subject.toLowerCase().includes('enterprise')
            ? 'consultation'
            : 'contact';
        await createEnquiry({
          source,
          name,
          email,
          subject,
          message,
        });
      } catch (persistError) {
        console.error('Failed to persist contact enquiry:', persistError);
      }
    }

    const timestamp = new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' });

    const emailBody = `
New Contact Message — Vessel

Submitted: ${timestamp}
Subject: ${subject}

Contact Details
───────────────
Name: ${name}
Email: ${email}

Message
───────
${message}
    `.trim();

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: notificationEmail,
      replyTo: email,
      subject: `[Vessel] Contact: ${subject} — ${name}`,
      text: emailBody,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
  }
}
