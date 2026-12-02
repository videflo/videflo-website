import { A, Callout, H3, LI, Mail, P, UL } from "@/components/legal/prose";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { contact, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

/*
  Google Play requires a web page where a person can request deletion of their
  account and data without installing the app (Data safety → "Delete account
  URL"). This page is that link, so it is exempt from the Coming Soon gate (see
  proxy.ts) the same way the app association files are: it must work whatever
  the gate says. What it says is deleted or kept must match the Privacy Policy's
  "Deleting your account" section, which is the authoritative statement.
*/
export const metadata = pageMetadata({
  title: "Delete Your Account",
  description: `How to delete your ${site.name} account and the data stored with it.`,
  path: "/delete-account",
});

export default function DeleteAccountPage() {
  return (
    <Section tone="shell" spacing="tight" className="pt-14 sm:pt-20">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>Account</Eyebrow>
          <h1 className="font-display text-display-lg text-ink mt-6 font-bold">
            Delete your {site.name} account
          </h1>

          <H3>In the app</H3>
          <P>
            Open {site.name}, go to <strong>Settings</strong>, and choose{" "}
            <strong>Delete Account</strong> at the bottom. This works on iPhone
            and on Android, and the deletion happens as soon as you confirm.
          </P>

          <H3>Without the app</H3>
          <P>
            Email <Mail address={contact.supportEmail} /> from the email address
            you use to sign in to {site.name}, with the subject &ldquo;Delete my
            account&rdquo;. We will reply to confirm that the request comes from
            you, and then delete your account and data as described below.
          </P>

          <H3>What is deleted</H3>
          <UL>
            <LI>
              Your {site.name} account, including the Apple or Google sign-in
              details it holds, your Profile and profile photo, Friends &amp;
              Family connections, invitations, notifications and push
              registrations.
            </LI>
            <LI>
              Every Tape you own in {site.name} Cloud, with all of its
              recordings, including every Shared Tape you own and the recordings
              other people added to it. This happens immediately, with no
              recovery period.
            </LI>
            <LI>
              When you delete your account in {site.name} for Android, or in{" "}
              {site.name} 1.0.2 or later on iPhone, everything the app keeps for
              it on that phone: the Tapes and recordings stored in the app,
              including any not yet backed up, their covers and thumbnails, and
              your settings for the account. Export anything you want to keep to
              your photo library or gallery first.
            </LI>
          </UL>

          <H3>What is kept</H3>
          <UL>
            <LI>
              Recordings you added to somebody else&rsquo;s Shared Tape stay in
              that Tape, no longer attributed to you.
            </LI>
            <LI>
              Reports are kept without a link to your account, and a minimal
              record that a Tape was deleted is kept so it cannot come back from
              a device that missed the deletion.
            </LI>
            <LI>
              Videos you exported to your photo library or gallery are never
              deleted.
            </LI>
            <LI>
              If you ask by email, if the account is also signed in on another
              device, or if you delete it in an earlier iPhone version (1.0.1 or
              before), the copies stored in {site.name} on those devices stay
              there until you delete them or remove the app.
            </LI>
          </UL>
          <P>
            The <A href="/privacy#deleting-your-account">Privacy Policy</A>{" "}
            describes this in full.
          </P>

          <Callout>
            Deleting your account does not cancel a subscription. Cancel it in
            your Apple Account settings, or in the Google Play Store under
            Payments &amp; subscriptions.
          </Callout>
        </div>
      </Container>
    </Section>
  );
}
