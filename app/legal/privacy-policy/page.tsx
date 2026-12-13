import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/legal/privacy-policy" } };

export default function PrivacyPolicy() {
  return (
    <LegalDoc title="Privacy policy" effective="12 December 2026 (version 2026-12-12)">
      <p>
        This policy explains what Java Mantra Corp (&ldquo;Talepuff&rdquo;, &ldquo;we&rdquo;) collects when you use the Talepuff owl (the story device, which the app and earlier versions of this policy call the &ldquo;cube&rdquo;), the Talepuff app and talepuff.com, why, and what you can do about it. The plain-words summary for parents is at /privacy and is part of this policy.
      </p>
      <h2>1. Who this is for</h2>
      <p>
        Talepuff is bought and set up by a parent or guardian (&ldquo;you&rdquo;). It is used by children. We know that, and we treat every request made through an owl as a child&rsquo;s data.
      </p>
      <h2>2. What we collect</h2>
      <ul>
        <li><strong>Account:</strong> your email address and a password we store only as a hash.</li>
        <li><strong>Child profile:</strong> a first name or nickname, an age, a time zone, a chosen voice and, only if you choose to tell us in the app, whether they are called she, he or they. We never ask for a surname, a photo, a birthday or a location.</li>
        <li><strong>Requests:</strong> the words a child says after pressing the button, produced by transcribing up to eight seconds of audio. The audio itself is discarded after transcription and is never stored.</li>
        <li><strong>Stories:</strong> the text, title and narration we generate in response, kept as your family&rsquo;s library.</li>
        <li><strong>Device data:</strong> the owl&rsquo;s serial, firmware version, when it was last online, and the name you give it, if you give it one.</li>
        <li><strong>Preferences:</strong> your family&rsquo;s settings: music, sleep sounds, whether stories of faith are told, and which version of the terms you accepted.</li>
        <li><strong>Payment:</strong> handled by our payment provider; we receive the plan status and the last four digits of a card, never the number.</li>
        <li><strong>Website:</strong> if you join the waitlist, your email address. We use privacy-respecting analytics without cookies.</li>
      </ul>
      <h2>3. Children&rsquo;s privacy (COPPA)</h2>
      <p>
        Before the first story can be told, we obtain a parent&rsquo;s consent in the app, tied to the parent&rsquo;s account. We collect about a child only what a story and your family&rsquo;s library need: the request, a first name and an age. We do not show advertising, we do not build profiles for marketing, and we do not sell or rent children&rsquo;s data to anyone. A parent can review what was collected (stories in the app, and the words of requests emailed to the account address on request), withdraw consent, and delete everything at any time from the app. Requests about children&rsquo;s data: <a href="mailto:hello@talepuff.com">hello@talepuff.com</a>.
      </p>
      <h2>4. How we use it</h2>
      <ul>
        <li>To transcribe a request and write and narrate a story for that request and age.</li>
        <li>To keep your family&rsquo;s library and replay stories.</li>
        <li>To run safety checks on requests and stories.</li>
        <li>To run your account, your plan and support.</li>
      </ul>
      <h2>5. Who we share it with</h2>
      <p>
        Requests, story text and your child&rsquo;s age are processed by an AI service provider under terms that forbid using them to train models. A story is written without your child&rsquo;s first name, unless your child says it to the owl. If you write to our support chat, the assistant that answers you runs at an AI service provider under the same terms; to answer, it can look up your account and your owl and, for each child, their first name, age and chosen voice, how many stories they have had and the date of the last one. It cannot look up what your child asked for or what a story said. Narration audio is stored with a cloud storage provider. Payments are processed by our payment provider. Each is bound by contract to use the data only to provide the service to us. We share data with nobody else, except where the law requires.
      </p>
      <h2>6. How long we keep it</h2>
      <ul>
        <li>Request audio: not kept.</li>
        <li>Request words: 30 days.</li>
        <li>Stories: for the life of your account; stories not played for 12 months may be removed, except favourites and the latest episode of a series.</li>
        <li>Account and child profiles: until you delete them.</li>
        <li>After an account is closed: 90 days, then deletion.</li>
        <li>Billing records: as long as tax law requires.</li>
      </ul>
      <h2>7. Your choices</h2>
      <p>
        In the app you can see each child&rsquo;s stories, change or remove a child, withdraw consent, and close your account. Closing erases every child, story and recording; it cannot be undone, and it reaches our backups within 30 days. The words of a request are deliberately not shown on any screen: under Privacy, ask us to email them and we send the list, with the date each was said, to the address this account was opened with. You can also email us to exercise any right you have under the laws of your state or country, including access, correction and deletion.
      </p>
      <h2>8. Security</h2>
      <p>
        All traffic between the owl, the app and our servers is encrypted. The owl holds only a token for its own account, never an API key or a password. Passwords are hashed. Our staff do not read a child&rsquo;s words except to investigate a problem you have raised or a refusal our safety checks made, and then only under a support case that records who looked and why.
      </p>
      <h2>9. Changes</h2>
      <p>We will email account holders before any change that affects children&rsquo;s data, and we will never make a change that reduces a child&rsquo;s protection retroactively.</p>
      <h2>10. Contact</h2>
      <p>Java Mantra Corp, <a href="mailto:hello@talepuff.com">hello@talepuff.com</a>.</p>
    </LegalDoc>
  );
}
