import { NextResponse } from 'next/server';

type Fields = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Partial<Fields>): Errors {
  const e: Errors = {};
  if (!f.name || f.name.trim().length < 2) e.name = 'Please tell us your name.';
  const phone = (f.phone ?? '').replace(/[\s()-]/g, '');
  if (!/^\+?\d{7,15}$/.test(phone)) e.phone = 'Enter a phone number we can reach you on.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.email ?? '').trim())) e.email = 'Enter a valid email address.';
  if (!f.projectType) e.projectType = 'Choose the kind of project.';
  if (!f.message || f.message.trim().length < 12) e.message = 'A sentence or two about the space, please.';
  return e;
}

export async function POST(request: Request) {
  let body: Partial<Fields>;
  try {
    body = (await request.json()) as Partial<Fields>;
  } catch {
    return NextResponse.json({ ok: false, message: 'Could not read the enquiry.' }, { status: 400 });
  }

  const errors = validate(body);
  if (Object.keys(errors).length) {
    return NextResponse.json(
      { ok: false, message: 'Please correct the highlighted fields.', errors },
      { status: 422 },
    );
  }

  // No mail provider is configured in this project, so the enquiry is recorded
  // server-side. Wire this up to your transactional mail service (Resend,
  // SendGrid, SES…) by replacing the log below with a send call.
  console.info('[contact] new enquiry', {
    name: body.name,
    email: body.email,
    phone: body.phone,
    projectType: body.projectType,
    length: body.message?.length ?? 0,
    at: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    message: 'Thank you — your enquiry has reached the studio. We reply within two working days.',
  });
}
