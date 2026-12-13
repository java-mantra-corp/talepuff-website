import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = { title: "Delete your account", alternates: { canonical: "/legal/delete-account" } };

export default function DeleteAccount() {
  return (
    <LegalDoc title="Delete your Talepuff account" effective="12 December 2026">
      <p>
        This page is for the Talepuff app and the Talepuff owl (the story device, which the app calls a &ldquo;cube&rdquo;), published by Java Mantra Corp. It says how to delete your account and what is kept with it, and what happens when you do.
      </p>
      <h2>In the app</h2>
      <p>
        Open Settings and choose &ldquo;Close account&rdquo;. The app asks for your password again, shows what will be erased, and erases it when you press &ldquo;Erase everything and close my account&rdquo;.
      </p>
      <h2>Without the app</h2>
      <p>
        Email <a href="mailto:hello@talepuff.com">hello@talepuff.com</a> from the address the account was opened with, and write &ldquo;delete my account&rdquo;. We answer to that address to make sure it is you, and then erase the account within 30 days.
      </p>
      <h2>What is erased</h2>
      <p>
        Your account and its email address; every child&rsquo;s first name and age, and the choices made for them; every story, its title and its narration; the words of the requests kept with the stories; the friends and keepsakes from the stories; your consent record. From our servers at once, and from our backups within 30 days. It cannot be undone.
      </p>
      <h2>What is kept</h2>
      <ul>
        <li>What a story cost us, with your account and your child taken off it, for up to 400 days.</li>
        <li>The words of a request that our safety checks refused, with your account and your child taken off them.</li>
        <li>Records of payments, for as long as tax law requires.</li>
        <li>Your owls stay yours: they are detached from the account and can be set up again, by you or by whoever you pass them on to.</li>
      </ul>
      <h2>To delete less than everything</h2>
      <p>
        Remove one child in the app (Family, then &ldquo;Remove&rdquo;). That child&rsquo;s profile and stories are erased in the same way, and the account stays.
      </p>
    </LegalDoc>
  );
}
