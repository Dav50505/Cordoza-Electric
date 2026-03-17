import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request?.json?.() ?? {};

    // Validate required fields
    if (!data?.firstName || !data?.email || !data?.projectType || !data?.message) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Save to database
    const submission = await prisma?.contactSubmission?.create?.({
      data: {
        firstName: data.firstName,
        lastName: data.lastName || '',
        email: data.email,
        phone: data.phone || '',
        projectType: data.projectType,
        message: data.message,
        status: 'new',
      },
    });

    // Create HTML email body
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #E07B00; padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: white; margin: 0;">New Contact Form Submission</h2>
        </div>
        <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #1A1A1A; margin-top: 0; border-bottom: 2px solid #E07B00; padding-bottom: 10px;">
              Contact Information
            </h3>
            <p style="margin: 10px 0;"><strong>Name:</strong> ${data?.firstName ?? ''} ${data?.lastName ?? ''}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${data?.email ?? ''}" style="color: #E07B00;">${data?.email ?? ''}</a></p>
            <p style="margin: 10px 0;"><strong>Phone:</strong> ${data?.phone ? `<a href="tel:${data.phone}" style="color: #E07B00;">${data.phone}</a>` : 'Not provided'}</p>
            <p style="margin: 10px 0;"><strong>Project Type:</strong> ${data?.projectType ?? ''}</p>
          </div>
          
          <div style="background: white; padding: 20px; border-radius: 8px;">
            <h3 style="color: #1A1A1A; margin-top: 0; border-bottom: 2px solid #E07B00; padding-bottom: 10px;">
              Project Details
            </h3>
            <div style="background: #f9fafb; padding: 15px; border-radius: 4px; border-left: 4px solid #E07B00;">
              <p style="margin: 0; white-space: pre-wrap;">${data?.message ?? ''}</p>
            </div>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-left: 4px solid #E07B00; border-radius: 4px;">
            <p style="margin: 0; color: #666; font-size: 14px;">
              <strong>Submitted:</strong> ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })} PST
            </p>
            <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
              <strong>Submission ID:</strong> ${submission?.id ?? 'N/A'}
            </p>
          </div>
        </div>
      </div>
    `;

    // Send email notification
    const appUrl = process?.env?.NEXTAUTH_URL ?? '';
    const appName = appUrl ? new URL(appUrl)?.hostname?.split?.('.')?.[0] ?? 'Cordoza Electric' : 'Cordoza Electric';

    const emailResponse = await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deployment_token: process?.env?.ABACUSAI_API_KEY,
        app_id: process?.env?.WEB_APP_ID,
        notification_id: process?.env?.NOTIF_ID_CONTACT_FORM_SUBMISSION,
        subject: `New ${data?.projectType ?? 'Electrical'} Project Inquiry from ${data?.firstName ?? ''} ${data?.lastName ?? ''}`,
        body: htmlBody,
        is_html: true,
        recipient_email: 'daniel@cordozaelectric.com',
        sender_email: `noreply@${appUrl ? new URL(appUrl)?.hostname : 'cordozaelectric.com'}`,
        sender_alias: `${appName} Contact Form`,
      }),
    });

    const emailResult = await emailResponse?.json?.() ?? {};
    
    if (!emailResult?.success && !emailResult?.notification_disabled) {
      console.error('Email notification failed:', emailResult?.message);
      // Continue even if email fails - form data is saved
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Contact form submitted successfully',
      submissionId: submission?.id
    });
  } catch (error: any) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to process submission',
        error: error?.message ?? 'Unknown error'
      },
      { status: 500 }
    );
  }
}
