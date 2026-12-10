import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getIndustryConfigBySlug } from '@/app/component/constants';
import { createEnquiry } from '@/lib/commerce/enquiries';
import { isDatabaseConfigured } from '@/prisma/db';

interface DemoRequestBody {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  companySize?: string;
  challenges?: string;
  timeline?: string;
  message?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body: DemoRequestBody = await request.json();

    const { fullName, company, email, phone, product, companySize, challenges, timeline, message } = body;

    if (!fullName?.trim() || !company?.trim() || !email?.trim() || !phone?.trim() || !product?.trim()) {
      return NextResponse.json(
        { error: 'Full name, company, email, phone, and product are required.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const productConfig = getIndustryConfigBySlug(product);
    const productName = productConfig?.productName ?? product;

    if (isDatabaseConfigured()) {
      try {
        await createEnquiry({
          source: 'demo',
          name: fullName,
          email,
          phone,
          company,
          productSlug: product,
          message: [challenges, message].filter(Boolean).join('\n\n') || undefined,
          meta: { companySize, timeline, productName },
        });
      } catch (persistError) {
        console.error('Failed to persist demo enquiry:', persistError);
      }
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

    const timestamp = new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' });

    const emailBody = `
New Demo Request , Vessel

Product: ${productName}
Submitted: ${timestamp}

Contact Details
───────────────
Name: ${fullName}
Company: ${company}
Email: ${email}
Phone: ${phone}
Company Size: ${companySize || 'Not specified'}
Timeline: ${timeline || 'Not specified'}

Challenges
──────────
${challenges || 'Not provided'}

Additional Information
──────────────────────
${message || 'Not provided'}
    `.trim();

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: notificationEmail,
      replyTo: email,
      subject: `[Vessel] Demo Request: ${productName} , ${company}`,
      text: emailBody,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send demo request. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Demo API error:', err);
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
  }
}
