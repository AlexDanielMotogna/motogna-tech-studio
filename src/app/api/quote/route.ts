import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { html, isEmail, line, paragraphs, text } from '@/lib/email';
import { getTranslation } from '@/lib/i18n';
import { formatPrice, isScopeComplete, isWebsite, pageCount } from '@/lib/quote-options';
import { estimate, parseQuote } from '@/lib/server/quote-pricing';

const row = (label: string, value: unknown) => html`
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: bold; width: 150px; vertical-align: top;">${label}:</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee;">${value}</td>
          </tr>`;

export async function POST(request: Request) {
  try {
    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const quote = parseQuote(body.quote);
    const result = quote && isScopeComplete(quote) ? estimate(quote) : null;
    const name = line(body.name);
    const email = line(body.email);
    const phone = line(body.phone);
    const notes = text(body.notes);

    if (!quote?.project || !result) {
      return NextResponse.json({ error: 'Invalid configuration' }, { status: 400 });
    }

    if (!name || !isEmail(email)) {
      return NextResponse.json({ error: 'A name and a valid email are required' }, { status: 400 });
    }

    const { quote: labels } = getTranslation('en');
    const money = (value: number) => formatPrice(value, 'en');
    const price = result.max ? `${money(result.min)} – ${money(result.max)}` : `from ${money(result.min)}`;
    const project = labels.project[quote.project];
    const website = isWebsite(quote.project);
    const cost = (value: number | null) => (value === null ? 'on request' : value === 0 ? 'included' : `+${money(value)}`);
    const lineNames = { pages: 'Extra pages', languages: 'Languages', ...labels.features };
    const features = result.lines.filter((item) => item.id !== 'pages' && item.id !== 'languages');
    const variant = (id: string) => (id === 'payments' ? ` (${labels.payments[quote.payments]})` : id === 'booking' ? ` (${labels.booking[quote.booking]})` : '');

    const { data, error } = await resend.emails.send({
      from: 'MOTOGNA Tech Studio <noreply@motogna.tech>',
      to: ['alex@motogna.tech'],
      replyTo: email || undefined,
      subject: `Quote Request: ${project} (${price})`,
      html: html`
        <h2>New Quote Request</h2>

        ${name || email || phone ? html`
        <div style="background: #f5f5f5; padding: 15px; margin-bottom: 20px;">
          <h3 style="margin: 0 0 10px 0;">Contact Information</h3>
          ${name ? html`<p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>` : ''}
          ${email ? html`<p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>` : ''}
          ${phone ? html`<p style="margin: 5px 0;"><strong>Phone:</strong> <a href="tel:${phone.replace(/[^+\d]/g, '')}">${phone}</a></p>` : ''}
        </div>
        ` : ''}

        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          ${row('Project', project)}
          ${row('Category', result.package ? `${result.category}, ${result.package}` : result.category)}
          ${website ? row('Pages', `${pageCount(quote)}: ${[...quote.pages.map((id) => labels.pages[id]), quote.otherPages ? `${quote.otherPages} more` : ''].filter(Boolean).join(', ')}`) : ''}
          ${website && quote.design ? row('Design', labels.design[quote.design]) : ''}
          ${quote.project === 'ecommerce' ? row('Shop', labels.shop[quote.shop]) : ''}
          ${quote.mobile && quote.project === 'mobile' ? row('App', labels.app[quote.mobile]) : ''}
          ${row('Languages', quote.languages)}
          ${row('Features', features.length ? features.map(({ id }) => html`${lineNames[id]}${variant(id)}<br>`) : 'None selected')}
          ${row('Separate offer', quote.services.map((id) => labels.services[id]).join(', ') || 'None')}
          ${row('Base price', money(result.base))}
          ${row('Extras', result.lines.map(({ id, cost: value }) => html`${lineNames[id]}: ${cost(value)}<br>`))}
          <tr style="background: #f9f9f9;">
            <td style="padding: 15px; font-weight: bold; font-size: 16px;">Estimated Price:</td>
            <td style="padding: 15px; font-size: 18px; font-weight: bold; color: #333;">${price} excl. VAT</td>
          </tr>
        </table>

        ${notes ? html`
        <div style="margin-top: 20px; padding: 15px; background: #f5f5f5;">
          <h3 style="margin: 0 0 10px 0;">Additional Notes</h3>
          <p style="margin: 0;">${paragraphs(notes)}</p>
        </div>
        ` : ''}

        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">Generated by MOTOGNA Tech Studio Project Configurator</p>
      `.value,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
