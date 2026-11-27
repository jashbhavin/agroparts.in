import type { Metadata } from 'next';
import Link from 'next/link';
import { business } from '@/lib/business';
export const metadata: Metadata = {title:'Privacy Policy | Agro Engineering Solutions',...(business.domain ? {alternates:{canonical:'/privacy-policy/'}} : {})};
const EFFECTIVE_DATE = '27 November 2026';
export default function Privacy() {
  const address = [business.address,business.city,business.state,business.postalCode,business.country].filter(Boolean).join(', ');
  const email = <a href={`mailto:${business.email}`}>{business.email}</a>;
  return <article className="section container legal">
    <p className="eyebrow">BUSINESS INFORMATION</p>
    <h1>Privacy Policy</h1>
    <p>{business.legalName || business.tradeName}<br/>{address}<br/>Email: {email}</p>
    <p>Effective date: {EFFECTIVE_DATE}</p>

    <h2>1. Who this policy covers</h2>
    <p>This policy explains how {business.tradeName} (“we”) handles personal information when you visit agroparts.in, contact us, or receive a WhatsApp message or a phone call from us about agricultural machinery, equipment and spare parts. It also covers our internal sales system, Agro Intelligence, which our team uses to manage enquiries and customer conversations.</p>

    <h2>2. Information we handle</h2>
    <ul>
      <li><strong>When you visit the website.</strong> The website has no enquiry form, account system, advertising pixels or analytics scripts. Our website hosting provider may process technical information such as IP address, browser details, pages requested and access times to deliver and protect the site.</li>
      <li><strong>Business contact records.</strong> Business name, contact name, phone number, location and the products or parts a business deals in or asks about.</li>
      <li><strong>When you contact us or we contact you.</strong> The content of our correspondence and what you tell us you need.</li>
      <li><strong>WhatsApp.</strong> Your WhatsApp number and profile name, the messages, button replies and documents exchanged with our business number, and delivery information (sent, delivered, read). We send and receive messages through the WhatsApp Business Platform operated by Meta.</li>
      <li><strong>Phone calls.</strong> Your phone number, the time and outcome of a call, and what you tell us you need. Some calls are made by an automated voice assistant. Calls made by the automated assistant are recorded and transcribed by our calling provider, and our team reviews the transcripts to follow up on what was discussed.</li>
    </ul>
    <p>We do not ask for sensitive personal information. Please do not send it.</p>

    <h2>3. Where contact details come from</h2>
    <p>The business contact details we hold come from:</p>
    <ul>
      <li>enquiries and messages sent to us, and information given to our sales team;</li>
      <li>records entered or imported into our sales system by our sales team.</li>
    </ul>
    <p>Business contact details may also be obtained from publicly accessible business listings, such as Google business listings, and from business-to-business trade directories, such as IndiaMART.</p>

    <h2>4. How we use it</h2>
    <ul>
      <li>To answer enquiries and send product details, catalogues and quotations that are asked for.</li>
      <li>To contact businesses about our products, by phone or WhatsApp.</li>
      <li>To route enquiries to the right member of our sales team and keep a record of the conversation.</li>
      <li>To act on requests to stop contacting you.</li>
      <li>To keep our systems secure and keep records that the law requires.</li>
    </ul>

    <h2>5. Stopping messages and calls</h2>
    <p>WhatsApp messages that we initiate are subject to applicable consent requirements. You can ask us to stop at any time, and we will respect that request. Reply STOP to a WhatsApp message, tell the caller, or email {email}. We record the request against your number so that we do not contact it again through that channel. We keep that record so that the request continues to be respected.</p>

    <h2>6. Service providers</h2>
    <p>We use service providers to run these activities. They process information on our behalf to deliver their service:</p>
    <ul>
      <li>Meta Platforms (WhatsApp Business Platform) for WhatsApp messaging.</li>
      <li>Sarvam AI for automated voice calls, call recordings and transcripts.</li>
      <li>Railway, which hosts the Agro Intelligence sales system and the workflow automation software that we operate ourselves, and Neon, which hosts its databases.</li>
      <li>Google (Google Sheets) for internal sales follow-up lists.</li>
      <li>GitHub (GitHub Pages) for hosting this website.</li>
      <li>Telecommunications, domain and email providers.</li>
    </ul>
    <p>Until November 2026 our workflow automation ran on a cloud-hosted service operated by n8n (n8n Cloud), and information handled by those workflows was processed through that service. We now operate the workflow automation software ourselves on Railway. Information processed through the earlier cloud-hosted service may remain subject to that provider’s own retention practices.</p>
    <p>Some of these providers may process information on servers outside India. We do not sell personal information. We share it with the service providers described here so that they can deliver their service, and we may disclose it where the law requires.</p>

    <h2>7. How long we keep it</h2>
    <p>We have not set fixed deletion periods. We keep enquiry, WhatsApp and call records while there is a business reason to keep them, such as an open enquiry, an ongoing customer relationship or a record the law requires. Our service providers may also keep information under their own retention practices. You can ask us to delete your information (section 9).</p>

    <h2>8. Your requests</h2>
    <p>You can contact us to ask what information we hold about you, to have it corrected, to ask for it to be deleted, or to raise a concern. Write to {email}. We will ask for enough detail to locate your records, such as the phone number we contacted.</p>

    <h2 id="deleting-your-data">9. Deleting your data</h2>
    <p>To request deletion of the information we hold about you, email {email} with the subject “Data deletion request” and the phone number concerned. A member of our team reviews and handles each request individually; the process is manual. We will reply to tell you what action we have taken, and whether we need to keep any record, for example to respect a request to stop contact or because the law requires it.</p>

    <h2>10. External services</h2>
    <p>WhatsApp and other external services operate under their own privacy terms. Information you send through them is processed by that service as well as by us.</p>

    <h2>11. Changes</h2>
    <p>We will update this page when our practices change and show the new effective date.</p>
    <Link href="/">← Return to homepage</Link>
  </article>;
}
