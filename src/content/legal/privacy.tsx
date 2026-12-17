/*
 * ============================================================================
 *  PRIVACY POLICY — Videflo 1.0
 * ============================================================================
 *
 *  Written against the shipping product (Videflo 1.0, build 23) and its privacy
 *  manifest, `Videflo/PrivacyInfo.xcprivacy`, which declares email address,
 *  name, user ID, photos or videos, other user content, purchase history and
 *  device ID — all linked to the person, none used for tracking, and
 *  `NSPrivacyTracking` false. Every factual claim below describes behaviour
 *  that exists in that build:
 *
 *    - An account is required, created with Sign in with Apple or Sign in with
 *      Google (Videflo 1.0.1). Apple identity comes from Apple's signed token;
 *      Google identity comes through Supabase Auth's Google OAuth (scopes
 *      openid, email, profile). Supabase stores the Google subject, email and
 *      its verified flag, name, and profile-picture URL; the apps use none of
 *      the name or picture for the Profile. Same-verified-email identities are
 *      linked automatically by Supabase Auth; manual linking is off.
 *    - A Profile (display name, username, photo or preset avatar) is required.
 *    - Recordings are made on the phone and, while "Back Up to Videflo Cloud"
 *      is on (the default), copied to Videflo Cloud with their Tape details.
 *    - Group Tapes (earlier "Shared Tapes", then "Collaborative Tapes") let
 *      invited people add recordings and watch the whole Tape.
 *    - A Tape's owner can turn on a share link: anyone with it watches the Tape
 *      in a browser on this website, without an account, until it is turned off.
 *    - Purchases go through Apple; subscription status is verified server-side
 *      with Apple and through RevenueCat.
 *    - Third-party code in the app is limited to the Supabase and RevenueCat
 *      SDKs. There is no analytics, advertising or crash-reporting SDK.
 *
 *  DRAFT REVISION (October 2026): the 30-day cloud retention period after a
 *  subscription ends, subscription service emails, Shared Tape deletion and
 *  device removal, the per-member full-Tape download permission, deletion
 *  records, and short-lived playback links. Not yet approved or published.
 *
 *  REVISION (December 2026, Videflo 1.0.2 for iPhone / 1.0.1 for Android):
 *  Videflo Free and Premium (monthly or yearly billing), When Premium ends
 *  (automatic deletion after the 30 days is OFF; the text says so), Recently
 *  Deleted (30 days), Collaborative Tape terminology. No Cloudflare text, no
 *  24-hour Delete Now promise and no backup-retention sentence (deferred to
 *  legal review).
 *
 *  REVISION (December 16, 2026, production since Dec 16): Free is 5 GB of
 *  Videflo Cloud storage in total for the account, shared by all its Tapes,
 *  personal and Group; Premium is 50 GB in total, monthly or yearly, with no
 *  larger sizes. Backup is automatic on both plans, within the allowance. When
 *  Premium ends the account moves to Free and nothing is locked or deleted:
 *  the "choose one Tape to keep" deadline, its reminders and its removal are
 *  retired (migration free5gb0); over 5 GB, everything is kept and new uploads
 *  pause. Recently Deleted counts toward the allowance (free5gb2). Group Tape
 *  storage follows the owner's plan (Owner-Pays). Share links (share1). The
 *  old keep, reminder and one-free-Tape tables (cloud_free_keeps,
 *  cloud_free_keep_reminders, cloud_free_tape_claims) are kept in the database,
 *  unused, so "Your plan" discloses them as records from an earlier version.
 *
 *  This document is a carefully written statement of that behaviour. It is not
 *  legal advice and has not been reviewed by counsel. Before publication:
 *
 *    1. Have counsel review it for the launch markets set in
 *       `availability.launchMarkets`: the United States (CCPA/CPRA and other
 *       state laws), Canada (PIPEDA), Australia (Privacy Act 1988 / APPs) and
 *       New Zealand (Privacy Act 2020) — plus Apple's App Store requirements.
 *    2. Resolve every OWNER DECISION in `src/config/site.ts` (postal address,
 *       exact entity name, monitored inboxes). Nothing renders as a placeholder;
 *       a missing value is simply omitted.
 *    3. Confirm the App Store privacy questionnaire ("App Privacy Details")
 *       matches the manifest and this text exactly.
 *    4. Update `legal.privacy` in `src/config/site.ts` whenever the text changes.
 *
 *  Do not add claims about features Videflo does not have, and do not restore
 *  the pre-Cloud claims ("no account", "nothing is uploaded") — they are false
 *  for this build.
 * ============================================================================
 */

import type { LegalSection } from "@/components/legal/LegalPage";
import { A, Callout, H3, LI, Mail, P, UL } from "@/components/legal/prose";
import {
  availability,
  contact,
  legal,
  site,
  subscription,
} from "@/config/site";
import { formatList } from "@/lib/format";

export const privacySections: readonly LegalSection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    content: (
      <>
        <P>
          This Privacy Policy explains how {legal.entityName},{" "}
          {legal.entityDescription} (“{site.name}”, “we”, “us”), handles
          information in connection with the {site.name} app, {site.name} Cloud,
          and this website. It applies wherever you use {site.name}.
        </P>
        <P>
          {site.name} is a camcorder and a private memory archive. The videos
          you record are created on your device and kept there. With{" "}
          {site.name} Free or Premium, they are also protected in {site.name}{" "}
          Cloud, within your plan’s storage allowance. A Tape can be shared with
          people you invite as a Group Tape, so that they can add their own
          recordings to it, and its owner can share it with a link so that
          anyone who has the link can watch it. This policy describes
          the information each of those parts involves, who can see it, and the
          controls you have.
        </P>
        <P>
          If you do not agree with this policy, please do not use {site.name}.
          Your use of the app is also governed by our{" "}
          <A href="/terms">Terms of Service</A>.
        </P>
      </>
    ),
  },
  {
    id: "how-videflo-works",
    heading: "How Videflo works, in brief",
    content: (
      <>
        <UL>
          <LI>
            <strong className="text-ink">
              You sign in with Apple or Google.
            </strong>{" "}
            {site.name} requires a {site.name} account. You create one by
            signing in with Apple or, if you prefer, with Google. There is no{" "}
            {site.name} password.
          </LI>
          <LI>
            <strong className="text-ink">
              You choose {site.name} Free or Premium.
            </strong>{" "}
            {site.name} Free costs nothing. It lets you record, import, watch
            and export Tapes, back them up to {site.name} Cloud, make as many
            Group Tapes as you like, and share links to your Tapes, with 5 GB of{" "}
            {site.name} Cloud storage in total for your account, shared by all
            your Tapes. Premium is a paid subscription, billed monthly or, where
            offered, yearly, and bought from Apple on iPhone or from Google Play
            on Android. It includes {subscription.includedStorageLabel} of{" "}
            {site.name} Cloud storage in total.
          </LI>
          <LI>
            <strong className="text-ink">You set up a Profile.</strong> A
            display name, a username, and a photo or one of {site.name}’s
            built-in avatars. This is how other {site.name} users recognise you.
          </LI>
          <LI>
            <strong className="text-ink">You record Tapes.</strong> Recordings
            are saved on your device first. While{" "}
            <strong className="text-ink">Back Up to {site.name} Cloud</strong>{" "}
            is on (it is on by default), your recordings are also copied to{" "}
            {site.name} Cloud with their Tape details automatically, on either
            plan, up to your storage allowance.
          </LI>
          <LI>
            <strong className="text-ink">You can share a Tape.</strong> Inviting
            someone to a Group Tape lets them see it, watch it, and add their
            own recordings to it, whether they use {site.name} Free or Premium.
            The Tape’s owner controls it, and its storage counts against the
            owner’s {site.name} Cloud allowance. The owner can also share a Tape
            with a link that anyone who has it can watch in a web browser,
            without a {site.name} account, until the owner turns the link off.
          </LI>
        </UL>
        <P>
          In the app, a Tape you share with people you invite is called a{" "}
          <strong className="text-ink">Group Tape</strong>. Earlier versions of{" "}
          {site.name} called it a{" "}
          <strong className="text-ink">Shared Tape</strong> or a{" "}
          <strong className="text-ink">Collaborative Tape</strong>. All of these
          names mean the same thing.
        </P>
      </>
    ),
  },
  {
    id: "information-we-process",
    heading: "Information Videflo processes",
    content: (
      <>
        <P>
          The categories below describe what {site.name} processes, where it
          comes from, and where it lives.
        </P>

        <H3>Account and sign-in information</H3>
        <P>
          When you sign in with Apple, Apple gives {site.name} a signed identity
          token. From it, {site.name} Cloud creates your account and records a
          stable account identifier and the email address associated with your
          Apple Account. If you chose Apple’s{" "}
          <strong className="text-ink">Hide My Email</strong>, that address is
          Apple’s private relay address rather than your real one. {site.name}{" "}
          uses this to identify your account. Your email address is never shown
          to other {site.name} users and cannot be used to search for you.
        </P>
        <P>
          When you sign in with Google, Google confirms who you are to{" "}
          {site.name} Cloud through our authentication provider, Supabase.
          Google shares a stable identifier for your Google Account, the email
          address on your Google Account and whether Google has verified it, and
          the name and a link to the profile picture on your Google Account.{" "}
          {site.name} Cloud keeps these with your account’s sign-in record and
          uses the identifier and email address to identify your account, in the
          same way as for Apple. {site.name} does not currently use your Google
          name or picture for your {site.name} Profile, and does not show them
          to other users.
        </P>
        <P>
          Signing in with Google gives {site.name} only this basic sign-in
          information. It does not give {site.name} access to your Gmail, Google
          Drive, Google Photos, contacts, calendar or any other content in your
          Google Account.
        </P>
        <P>
          <strong className="text-ink">
            Signing in with Apple and with Google.
          </strong>{" "}
          Each {site.name} account has one email address. If you sign in with
          Google using an email address that already belongs to an existing{" "}
          {site.name} account and is verified by both providers (for example,
          because you previously signed in with Apple using that same address),
          Google is normally added as another way to sign in to that same
          account, and your Tapes, Profile and subscription stay as they are. If
          the addresses do not match, including when you chose Hide My Email
          with Apple, signing in with Google creates a separate, new {site.name}{" "}
          account. To keep using an existing account, sign in the same way you
          did before.
        </P>

        <H3>Profile information</H3>
        <P>
          Your display name, your username, and your profile photo or chosen
          avatar. You provide these yourself when you set up your Profile.
          Usernames are unique and, once claimed, cannot be changed. A profile
          photo is stored in {site.name} Cloud under your account; a built-in
          avatar is stored only as a choice.
        </P>
        <P>
          Your Profile is visible to other {site.name} users in the situations
          described under <A href="/privacy#visibility">Who can see what</A>.
        </P>

        <H3>Your recordings and Tapes</H3>
        <P>
          The videos you record with {site.name}, videos you choose to import
          from your photo library into a Tape, and the details that describe
          them: Tape names, recording names, cover photos, the date and time
          each recording was made and the time zone it was made in, the Tape’s
          orientation, and each recording’s length and file size. {site.name}{" "}
          also computes a fingerprint (a cryptographic hash) of each recording
          file so that {site.name} Cloud can verify an upload arrived intact and
          never stores the same recording twice.
        </P>
        <P>
          All of this is stored on your device. While Back Up to {site.name}{" "}
          Cloud is on, it is also uploaded to and stored in {site.name} Cloud,
          on either plan, up to your storage allowance. The original files on
          your device are
          never modified. They are
          removed from your device when you choose{" "}
          <strong className="text-ink">Remove from This iPhone</strong> (on
          Android, <strong className="text-ink">Remove from This Phone</strong>)
          for a Tape that is already protected in {site.name} Cloud, and in two
          cases
          involving Group Tapes: a recording you add to a Group Tape is
          removed from your device automatically once its upload to{" "}
          {site.name} Cloud is confirmed complete (a recording whose upload is
          unfinished, failed or unconfirmed stays, and copies you download with
          Download to This iPhone are not removed this way), after which you can
          reach it only through {site.name} Cloud while you have access to the
          Tape; and when the owner of a Group Tape uses Delete for Everyone,
          its recordings are removed from {site.name} on every member’s device,
          on iPhone and on Android. Videos you have exported to Apple Photos,
          or saved to your Android phone’s gallery, are never removed by{" "}
          {site.name}.
        </P>
        <P>
          In {site.name} 1.0.2 for iPhone and 1.0.1 for Android, or later, once
          Recently Deleted is available, when you delete a recording or a Tape
          that was never backed up to{" "}
          {site.name} Cloud, {site.name} keeps its video on the device where you
          deleted it, in Recently Deleted, for 30 days so that you can recover
          it, and then removes it. It stays on that device only and is not
          uploaded while it is there. If the device is running low on storage,{" "}
          {site.name} may remove these videos sooner, oldest first. Before
          Recently Deleted is available, such a video is removed from the
          device when you delete it.
        </P>
        <P>
          Collections, the groups you organise Tapes into, and your app
          preferences stay on your device and are not uploaded.
        </P>

        <H3>Group Tapes, share links, invitations and Friends &amp; Family</H3>
        <P>
          When you share a Tape, {site.name} Cloud records who owns it, who has
          been invited, who accepted, which recordings each person added, and,
          for each member, whether the owner has allowed them to download and
          export the whole Tape. When you send or accept a Friends & Family request, it records
          that connection. An invitation sent by text message contains a
          single-use link; the link identifies the invitation, not you, and the
          page it opens on this website names no Tape and no person.
        </P>
        <P>
          When you share a Tape with a link, {site.name} Cloud records the link,
          the Tape it belongs to, who turned it on and when. Turning the link
          off removes that record, and turning it on again makes a new link.
          Anyone who opens the link watches the Tape on this website; see{" "}
          <A href="/privacy#visibility">Who can see what</A>.
        </P>

        <H3>Reports and blocks</H3>
        <P>
          When you report a person, a Group Tape or a recording, {site.name}{" "}
          Cloud records your account, what you reported, the reason you chose,
          any details you add, and when you reported it. It also stores the
          reported person’s display name and username and the Tape’s title as
          they were at that moment, so that a later change of name cannot hide
          what was reported. As a report is reviewed, {site.name} records its
          status, any notes the reviewer makes, who reviewed it and when.
        </P>
        <P>
          When a report is submitted, {site.name} automatically sends an email
          about it to the {site.name} support mailbox so that it can be
          reviewed. The email contains the details of the report: the account
          identifiers, display names and usernames of the person who made the
          report and the person reported, the reason chosen, any details
          written, when the report was made and its status, and how many other
          reports concern the same account. Where a Group Tape or a recording
          was reported, it also includes the Tape’s title and identifier and
          information that identifies the recording, such as its title, its
          length, when it was recorded and who added it. Report emails never
          include a recording, a link to one, or the location where any file is
          stored.
        </P>
        <P>
          When you block somebody, {site.name} Cloud records that you blocked
          them and when. Display names, usernames and Group Tape titles are
          checked against a list of words that are not allowed; this check looks
          only at that text.
        </P>

        <H3>Notifications</H3>
        <P>
          {site.name} keeps a record of the notifications it shows you inside
          the app, for example that somebody invited you to a Tape, accepted
          your request, or added a recording to a Group Tape. Each notification
          stores the name and username of the person it is about and the title
          of the Tape it concerns, as they were at the time, so the notification
          reads correctly even when you are offline.
        </P>
        <P>
          If you allow notifications on your device, {site.name} registers the
          device token Apple assigns to your device, together with the app
          version and whether the app is a test or App Store build, so that it
          can deliver push notifications through Apple. On Android, if you allow
          notifications, {site.name} registers the registration token Firebase
          Cloud Messaging assigns to the app on your device, together with the
          app version, so that it can deliver push notifications through
          Google. Signing out removes this device’s token, and deleting
          your account removes all of them. The text of a push
          notification is generic: it never contains a name, a Tape title, a
          username or a file name.
        </P>

        <H3>Subscription and purchase information</H3>
        <P>
          On Android, purchases are made through your Google Account using
          Google Play’s billing system, and Google processes the payment. We do
          not collect or store your card number, bank details or billing
          address. To confirm the subscription and set your {site.name} Cloud
          allowance, {site.name} sends the purchase token Google Play gives the
          app to our servers, which ask Google Play about it directly, and
          receives the product, its status, when it renews or expires, the
          order identifier, and whether it is a test purchase. When a purchase
          is made, Google Play also receives a one-way coded form of your{" "}
          {site.name} account identifier, so that the purchase stays with your
          account; it does not reveal the identifier itself.
        </P>
        <P>
          On iPhone, 
          purchases are made through your Apple Account using Apple’s in-app
          purchase system, and Apple processes the payment. We do not collect or
          store your card number, bank details or billing address. To confirm
          that your subscription is active and to set your {site.name} Cloud
          allowance, {site.name} receives from Apple, directly and through our
          subscription infrastructure provider, information about your
          transactions: the product, its status, when it renews or expires,
          transaction identifiers, and whether it was made in Apple’s sandbox or
          production environment.
        </P>

        <H3>Your plan</H3>
        <P>
          {site.name} Cloud records whether your account uses {site.name} Free
          or Premium. If Premium has ended, it records when your paid access
          ended. Records from an earlier version of {site.name} Free may remain
          on your account until it is deleted: which Group Tape you chose to
          keep after Premium ended (or that {site.name} chose for you), any
          reminders sent about the deadline that version set for that choice,
          and that your account had used its one free Group Tape. These records
          hold no recording, title or other content, no longer affect what you
          can store, watch or share, and are deleted with your account.
        </P>

        <H3>Device and technical information</H3>
        <P>
          Our subscription infrastructure provider receives your {site.name}{" "}
          account identifier and an identifier for your device so that a
          purchase can be matched to your account. Our backend provider
          processes standard technical information about each request the app
          makes, such as your IP address and the time of the request, in order
          to deliver the service and keep it secure. {site.name} does not use
          the advertising identifier, and it contains no advertising or
          analytics identifiers of any kind.
        </P>

        <H3>Information you send us directly</H3>
        <P>
          If you email support, we receive your email address, your message, and
          anything you choose to attach, which may include a description of your
          device or a screenshot. We use it to answer you.
        </P>

        <H3>Website information</H3>
        <P>
          When you visit this website, our hosting provider processes standard
          technical information such as your IP address, browser type, and the
          pages you request, in order to serve the site and keep it secure. This
          website uses no analytics service, no advertising trackers, and sets
          no tracking cookies.
        </P>
        <P>
          When you open a link to a Tape shared with you, the page that shows
          the Tape keeps no log of its own. Our hosting provider’s request logs
          record the address of the page, which contains the link, for a short
          time.
        </P>
      </>
    ),
  },
  {
    id: "permissions",
    heading: "Camera, microphone and Photos access",
    content: (
      <>
        <P>
          {site.name} is a recording app, so it asks iOS for access to the
          hardware it needs. Every permission is requested by iOS, granted by
          you, and can be changed or revoked at any time in{" "}
          <strong className="text-ink">Settings → {site.name}</strong> on your
          device.
        </P>
        <UL>
          <LI>
            <strong className="text-ink">Camera.</strong> Required to record
            video. {site.name} records only while you have started a recording
            in the app.
          </LI>
          <LI>
            <strong className="text-ink">Microphone.</strong> Required to
            capture sound with your video. Without it, {site.name} cannot record
            audio.
          </LI>
          <LI>
            <strong className="text-ink">Photos, add only.</strong> Requested
            only when you save a video from {site.name} into your photo library.{" "}
            {site.name} never asks to read your library.
          </LI>
        </UL>
        <P>
          Choosing a cover photo, or choosing videos from your library to add to
          a new Tape, uses Apple’s own picker: iOS shows you your library and
          hands {site.name} only the items you tap. {site.name} does not see the
          rest of your library, which is why no permission prompt appears. On
          Android, {site.name} uses Android’s own photo picker in the same way,
          and saving a video to your gallery needs no permission on Android 10
          and later (Android 9 asks for storage access when you first save).
        </P>
        <P>
          If you decline a permission, the related part of the app simply will
          not work; nothing else about your use of {site.name} changes.
        </P>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "How information is used",
    content: (
      <>
        <P>We use the information described above to:</P>
        <UL>
          <LI>
            create and operate your {site.name} account and Profile, and let
            other users recognise you where you choose to interact with them;
          </LI>
          <LI>
            store your recordings and Tapes in {site.name} Cloud, play them back
            to you, including on a new phone, and let you download them again;
          </LI>
          <LI>
            operate Group Tapes: deliver invitations, show members the Tape and
            its recordings, and attribute recordings to the people who made
            them; and, while a Tape’s owner keeps its share link on, show the
            Tape to anyone who opens that link;
          </LI>
          <LI>
            confirm whether you use {site.name} Free or Premium, apply the{" "}
            {site.name} Cloud allowance that comes with it, and tell you when
            that allowance is nearly or fully used;
          </LI>
          <LI>
            when Premium ends, move your account to {site.name} Free and keep
            everything you have stored, as described under{" "}
            <A href="/privacy#videflo-cloud">When Premium ends</A>;
          </LI>
          <LI>
            send you service messages about your account, in the app and, if
            you allow notifications, as push notifications, for example when
            Premium is scheduled to end or has ended. We may also send them by
            email to the address associated with your account. These are not
            marketing;
          </LI>
          <LI>
            once Recently Deleted is available, keep Tapes and recordings you
            delete there for 30 days, so that you can recover them, and then
            delete them permanently;
          </LI>
          <LI>
            make sure a Tape or recording that has been deleted stays deleted
            on every device, including one that was offline when it was
            deleted, and that one you recover comes back on them;
          </LI>
          <LI>deliver the notifications you have chosen to receive;</LI>
          <LI>respond to your support requests;</LI>
          <LI>
            keep the service secure and working, and detect, prevent and address
            abuse;
          </LI>
          <LI>
            review reports, apply blocks, and enforce our Terms of Service to
            protect the people who use {site.name}; and
          </LI>
          <LI>comply with legal obligations.</LI>
        </UL>
      </>
    ),
  },
  {
    id: "what-we-do-not-do",
    heading: "What Videflo does not do",
    content: (
      <>
        <UL>
          <LI>
            <strong className="text-ink">
              No advertising and no tracking.
            </strong>{" "}
            {site.name} contains no advertising, no advertising identifiers, and
            no third-party analytics, attribution or crash-reporting software.
            We do not track you across other companies’ apps or websites.
          </LI>
          <LI>
            <strong className="text-ink">
              No selling of your information.
            </strong>{" "}
            We do not sell your personal information, and we do not share it for
            advertising.
          </LI>
          <LI>
            <strong className="text-ink">No analysis of your footage.</strong>{" "}
            {site.name} does not analyse, transcribe, run recognition on, or use
            your recordings to train any model, and it does not monitor or scan
            them. Thumbnails you see in the app are generated on your own
            device. A person at {site.name} looks at a recording only when it
            has been reported and the report cannot be decided without it.
          </LI>
          <LI>
            <strong className="text-ink">
              No reading of your photo library.
            </strong>{" "}
            Every photo or video {site.name} receives from your library is one
            you picked yourself in Apple’s picker.
          </LI>
          <LI>
            <strong className="text-ink">No {site.name} password.</strong> We
            never hold a password for you. You sign in with Apple or Google.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "visibility",
    heading: "Who can see what",
    content: (
      <>
        <H3>Other Videflo users</H3>
        <UL>
          <LI>
            <strong className="text-ink">Your Profile</strong> (display name,
            username and avatar) can be seen by people who search for your exact
            username, by your Friends &amp; Family connections, by the members
            of any Tape you share or join, and by anyone you send or receive a
            request or invitation from. There is no public directory, no
            followers, and no way to search by real name or email address.
          </LI>
          <LI>
            <strong className="text-ink">A Group Tape</strong> (its title,
            cover, every recording in it, and who added each recording) can be
            seen and watched by the Tape’s owner and every member who has
            accepted an invitation. Recordings you add to somebody else’s Group
            Tape become part of that Tape. Members can download and export the
            recordings they made, and the whole Tape only if the owner allows
            it. That permission is not copy protection: anyone who can watch a
            recording could capture it by other means, so share Tapes only with
            people you trust. If the owner deletes a Group Tape, its members can
            no longer see it. If the owner recovers it from Recently Deleted,
            the members who had joined it can see it again. A recording a member
            deletes from a Group Tape can be recovered by the Tape’s owner for
            30 days, and the member is told this when they delete it. A member
            does not need Premium. A Group Tape’s storage follows its owner’s
            plan: recordings any member adds count against the Tape owner’s{" "}
            {site.name} Cloud allowance, not the member’s. Members keep their
            access for as long as they are members, including if the owner’s
            Premium ends.
          </LI>
          <LI>
            <strong className="text-ink">A Tape shared with a link</strong> (its
            title, date and recordings) can be watched in a web browser by
            anyone who has the link, without a {site.name} account, until the
            owner turns the link off. A link can be passed on, so share it only
            with people you trust. The page does not show who owns the Tape or
            who added each recording, and it does not let anyone download or
            change the Tape.
          </LI>
          <LI>
            <strong className="text-ink">A personal Tape</strong> is visible to
            nobody but you, unless you share it with a link.
          </LI>
          <LI>
            A Friends &amp; Family connection on its own gives nobody access to
            any of your Tapes.
          </LI>
          <LI>
            <strong className="text-ink">Reports and blocks</strong> are not
            visible to other {site.name} users. A person you report or block is
            not told, and nobody is told who reported them. You cannot read a
            report back after sending it.
          </LI>
        </UL>

        <H3>The {site.name} team</H3>
        <P>
          Reports are reviewed only by authorized members of the {site.name}{" "}
          team, through access restricted to that purpose, including the support
          mailbox that receives report notifications. When reviewing a report,
          they look at the report and, only where needed to decide it, the
          reported Profile, Tape or recording. A reported recording is viewed
          only in {site.name} Cloud, never by email.
        </P>
        <H3>Service providers</H3>
        <P>
          The providers listed under{" "}
          <A href="/privacy#service-providers">Service providers</A> process
          information on our behalf in order to run {site.name}. They may not
          use it for their own purposes.
        </P>
        <H3>Legal requirements</H3>
        <P>
          We may disclose information if required to do so by law, or where we
          believe in good faith that disclosure is necessary to protect the
          rights, safety or property of {site.name}, our users or the public.
        </P>
        <H3>A change of ownership</H3>
        <P>
          If {legal.entityName} is involved in a merger, acquisition or sale of
          assets, information may be transferred as part of that transaction. We
          will make reasonable efforts to tell you before your information
          becomes subject to a different privacy policy.
        </P>
      </>
    ),
  },
  {
    id: "service-providers",
    heading: "Service providers",
    content: (
      <>
        <P>
          We rely on a small number of providers to operate {site.name}. Each
          processes information only as needed to provide its service to us.
        </P>
        <UL>
          <LI>
            <strong className="text-ink">Apple:</strong> Sign in with Apple, App
            Store distribution, in-app purchases and subscription billing, and
            push notification delivery. Apple’s handling of your Apple Account
            and payment information is governed by Apple’s own privacy policy.
          </LI>
          <LI>
            <strong className="text-ink">Google Play:</strong> distribution of{" "}
            {site.name} for Android, and in-app purchases and subscription
            billing on Android. Google’s handling of your Google Account and
            payment information is governed by{" "}
            <A href="https://policies.google.com/privacy">
              Google’s own privacy policy
            </A>
            .
          </LI>
          <LI>
            <strong className="text-ink">Google:</strong> Sign in with Google,
            when you choose it, and push notification delivery on Android
            (Firebase Cloud Messaging). Google confirms who you are and shares the basic
            account information described under{" "}
            <A href="/privacy#information-we-process">
              Information {site.name} processes
            </A>
            . Google’s handling of your Google Account is governed by{" "}
            <A href="https://policies.google.com/privacy">
              Google’s own privacy policy
            </A>
            .
          </LI>
          <LI>
            <strong className="text-ink">Supabase:</strong> the infrastructure
            behind {site.name} Cloud: your account and sign-in (including
            receiving the result of Sign in with Apple and Sign in with Google),
            the database that holds your Tape details, Profile, connections and
            notifications, the storage that holds your recordings and profile
            photo, and the server code that enforces who may access what.
          </LI>
          <LI>
            <strong className="text-ink">RevenueCat:</strong> subscription
            infrastructure that records your App Store and Google Play
            purchases against your{" "}
            {site.name} account, so that your subscription and {site.name} Cloud
            allowance follow you to a new phone.
          </LI>
          <LI>
            <strong className="text-ink">Vercel:</strong> hosting for this
            website.
          </LI>
          <LI>
            <strong className="text-ink">Resend:</strong> delivers the automated
            emails {site.name} sends: service emails to you about your
            subscription and {site.name} Cloud, and, to our support mailbox,
            notifications of new reports and operational alerts about the
            service. Operational alerts contain counts and status information
            about {site.name}’s systems, not information about you.
          </LI>
          <LI>
            <strong className="text-ink">Microsoft:</strong> Microsoft 365 hosts
            our support mailbox, which receives your support emails, report
            notifications and operational alerts.
          </LI>
        </UL>
        <P>
          The <strong className="text-ink">Share Feedback</strong> link in{" "}
          {site.name}’s Settings opens a feedback board run by a separate
          company, outside the app. Anything you post there is governed by that
          service’s own terms and privacy policy.
        </P>
      </>
    ),
  },
  {
    id: "videflo-cloud",
    heading: "Videflo Cloud, your device, and storage allowances",
    content: (
      <>
        <P>
          On {site.name} Free and Premium, your Tapes are backed up to{" "}
          {site.name} Cloud automatically, up to your storage allowance, and for
          your personal Tapes {site.name} Cloud is a copy, never a replacement.
          A recording is written to your device first, and the
          original file there is never modified by a backup, a download, or
          playback. Recordings in a Group Tape are the exception: once their
          upload is confirmed, the copy in {site.name} Cloud is the one{" "}
          {site.name} keeps, and the copy on your device is removed, as
          described in{" "}
          <A href="/privacy#information-we-process">Information Videflo processes</A>.
        </P>
        <UL>
          <LI>
            <strong className="text-ink">Back Up to {site.name} Cloud</strong>{" "}
            can be switched off in Settings → {site.name} Cloud → Backup
            Settings. While it is off, new recordings stay on your device only.
            Anything already in {site.name} Cloud stays there; see{" "}
            <A href="/privacy#retention">How long information is kept</A>.
          </LI>
          <LI>
            <strong className="text-ink">Remove from This iPhone</strong> frees
            the space a protected Tape uses on your device. The Tape then plays
            by streaming from {site.name} Cloud, and{" "}
            <strong className="text-ink">Download to This iPhone</strong> brings
            the files back. {site.name} verifies that every recording is safely
            in {site.name} Cloud before it will remove a local copy.
          </LI>
          <LI>
            <strong className="text-ink">Your allowance.</strong>{" "}
            {site.name} Free includes 5 GB of {site.name} Cloud storage in
            total, shared by all your Tapes, including their covers. Premium
            includes {subscription.includedStorageLabel} of {site.name} Cloud
            storage in total. The owner of a Group Tape pays for that Tape’s
            storage, including recordings members add, whether those members
            use Free or Premium. Tapes and recordings waiting in Recently
            Deleted count toward your allowance until they are permanently
            deleted. If your account goes over its allowance, {site.name} keeps
            everything already stored and pauses new uploads until you free up
            space or get more storage; {site.name} does not delete your content
            automatically because you are over your allowance. What happens
            when Premium ends is described below.
          </LI>
        </UL>
        <Callout title="When Premium ends">
          <p>
            When Premium ends, because it expired or was cancelled or refunded,
            your account moves to {site.name} Free. You can keep using{" "}
            {site.name}, and nothing on your device is deleted.
          </p>
          <p className="mt-3">
            Nothing is locked or deleted because Premium ended. Your Tapes in{" "}
            {site.name} Cloud, personal and Group, stay available to play,
            download and export, and members of your Group Tapes keep their
            access.
          </p>
          <p className="mt-3">
            If you have more stored than the 5 GB {site.name} Free includes,{" "}
            {site.name} keeps everything already stored and pauses new uploads
            until you free up space or get more storage. Recordings that have
            not been uploaded stay on your device in the meantime. See the{" "}
            <A href="/terms#videflo-cloud">Terms of Service</A>.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long information is kept",
    content: (
      <>
        <UL>
          <LI>
            <strong className="text-ink">Recordings and Tapes</strong> in{" "}
            {site.name} Cloud are kept while your account exists, until you
            delete them. They are not deleted because Premium ends. Deleting a
            Tape removes it from your library
            when you delete it, and from every member’s view of a Group Tape.
            What happens to its copies in {site.name} Cloud is described
            under Recently Deleted, below. When the owner deletes a Group Tape with Delete for
            Everyone, it disappears for every member at once, including
            recordings other members added. Copies on members’ devices inside{" "}
            {site.name} are removed the next time each device connects to{" "}
            {site.name} Cloud; on a device that is offline, or that has the Tape
            open or is recording, this happens as soon as it safely can. Videos
            already saved to Apple Photos, or to an Android phone’s gallery, are
            not affected. On a Group Tape, the owner can delete any
            single recording, and a member can delete a recording they added,
            for everyone. On a personal Tape, deleting a single recording
            removes it from your device and from the Tape everywhere. In both
            cases its copy in {site.name} Cloud is handled as described under
            Recently Deleted, below. If you are offline, the recording disappears from the Tape
            immediately, and the deletion reaches {site.name} Cloud when your
            phone reconnects. {site.name} may temporarily retain the local file
            until the deletion is confirmed, then removes it.
          </LI>
          <LI>
            <strong className="text-ink">Recently Deleted.</strong> When you
            delete a Tape or a recording, it disappears from the app when you
            delete it. Whether you can get it back depends on whether Recently
            Deleted is available yet. We will make it available after the
            latest version of {site.name} is on the App Store and Google Play,
            and the app tells you before you confirm whether a deletion can be
            undone.
            <span className="mt-3 block">
              <strong className="text-ink">Before Recently Deleted is
              available,</strong> what you delete cannot be recovered. Its copies
              in {site.name} Cloud are permanently deleted, and their files are
              removed from our storage as described at the end of this section.
              While we prepare Recently Deleted, there may be a short period in
              which {site.name} Cloud keeps what you delete for up to 30 days
              without your being able to see it. Anything kept this way appears
              in Recently Deleted once it is available, if its 30 days have not
              ended, and is otherwise permanently deleted when they end.
            </span>
            <span className="mt-3 block">
              <strong className="text-ink">Once Recently Deleted is
              available,</strong> when you delete a Tape or a recording, its copies
              in {site.name} Cloud are kept for 30 days so that it can be
              recovered. In {site.name} 1.0.2 for iPhone and 1.0.1 for Android,
              or later, you can see these items in Settings → Recently Deleted,
              recover them, or delete them permanently with Delete Now. Only the owner of a Tape
            can see and recover its deleted Tape or recordings there. That
            includes a recording a member deleted from the owner’s Group Tape:
            it is kept for the owner for 30 days in the same way, and the
            member who deleted it cannot recover it. So that a Tape can be
            restored as it was, {site.name} Cloud also keeps its details for
            those 30 days: its title and cover, the names, order and captions of
            its recordings, and who its members and invited people were (their
            account identifiers, not their Profiles). These details are visible
            to nobody but the owner, in Recently Deleted. Items in Recently
            Deleted count toward your storage allowance until they are
            permanently deleted. A recording that
            was never backed up is kept only on the device where you deleted it,
            as described under{" "}
            <A href="/privacy#information-we-process">
              Information {site.name} processes
            </A>
            .
            </span>
            <span className="mt-3 block">
              Items in Recently Deleted already count toward your allowance, so
            recovering one does not use more storage. Each item’s 30 days keep
            running whatever your plan.
            </span>
            <span className="mt-3 block">
              After its 30 days, or as soon as you choose Delete Now, a Tape or
            recording and these details are permanently deleted from{" "}
            {site.name} Cloud. Recently Deleted does not apply when you delete
            your account or when we delete information because you asked us to.
            In those cases there is no recovery period,
            and content is permanently deleted as described below.
            </span>
          </LI>
          <LI>
            <strong className="text-ink">
              Your account, Profile, connections, invitations and notification
              history
            </strong>{" "}
            are kept while your account exists and removed when you delete it;
            see{" "}
            <A href="/privacy#deleting-your-account">Deleting your account</A>.
          </LI>
          <LI>
            <strong className="text-ink">Notifications</strong> expire on their
            own. Informational notifications are removed 72 hours after you read
            them, or 7 days after they arrive if you never do. Notifications
            that ask you to act, such as an invitation or a request, stay until
            you answer them, and are removed 7 days after that if you had read
            them or 14 days after if you had not.
          </LI>
          <LI>
            <strong className="text-ink">Deletion records.</strong> When a Tape
            is deleted, {site.name} Cloud keeps a minimal record of the
            deletion: the Tape’s identifier, its owner’s account identifier, the
            reason, when it was deleted, when its stored files were cleared
            and, if it was recovered from Recently Deleted, when it was
            recovered. It contains no recording, title or other content, and it
            is used only to stop a deleted Tape from coming back from a device
            that missed the deletion, and to let devices show a recovered Tape
            again. These records are kept for as long as they are needed
            for that purpose, including after the account is deleted.
          </LI>
          <LI>
            <strong className="text-ink">Push registrations</strong> are
            deactivated when you sign out or when Apple reports that the device
            can no longer be reached, and deleted with your account.
          </LI>
          <LI>
            <strong className="text-ink">Reports</strong> and their review
            history are kept for as long as we need them to review and act on
            reports and to protect the people who use {site.name}. We have not
            set a fixed period; if we do, this policy will say so. Blocks are
            kept until you unblock the person. Report notification emails in our
            support mailbox are kept for as long as they are needed for these
            same purposes. Our email delivery provider may also keep a record of
            each message it delivers, for a limited period set by its own
            retention settings.
          </LI>
          <LI>
            <strong className="text-ink">Subscription and plan records</strong>{" "}
            are kept while your account exists, so that your plan, access and
            allowance can be confirmed. Records from an earlier version of{" "}
            {site.name} Free, described under{" "}
            <A href="/privacy#information-we-process">
              Information {site.name} processes
            </A>
            , are kept until your account is deleted.
          </LI>
          <LI>
            <strong className="text-ink">Support emails</strong> are kept for as
            long as needed to handle your request and to keep a reasonable
            record of it.
          </LI>
        </UL>
        <P>
          When content is permanently deleted from {site.name} Cloud (at the
          end of its 30 days in Recently Deleted, when you choose Delete Now,
          when you delete it before Recently Deleted is available, or in the
          cases where Recently Deleted does not apply), it can no longer be
          recovered, and its files are removed from our storage by a background
          process, usually within minutes. We check for expired items every
          hour and retry file removal if it doesn’t finish.
        </P>
      </>
    ),
  },
  {
    id: "deleting-your-account",
    heading: "Deleting your account",
    content: (
      <>
        <P>
          <strong className="text-ink">Delete Account</strong>, at the bottom of{" "}
          {site.name}’s Settings, permanently deletes your {site.name} account.
          It cannot be undone. When you confirm:
        </P>
        <UL>
          <LI>
            your account (including the Apple or Google sign-in details it
            holds), Profile, profile photo, Friends &amp; Family connections,
            invitations, notifications and push registrations are deleted;
          </LI>
          <LI>
            blocks you made, and blocks other people made of you, are deleted;
            reports you made are kept but are no longer linked to your account,
            although they still contain what you reported and any details you
            wrote; reports about you are kept and are no longer linked to your
            account, but they still contain the display name, username and any
            Tape title recorded when they were made, so they are not anonymous;
          </LI>
          <LI>
            every Tape you own is deleted from {site.name} Cloud, together with
            all of its recordings, including every Group Tape you own and the
            recordings other people contributed to it. This takes effect
            immediately, with no recovery period, and their files are then
            removed from our storage as described under How long information is
            kept. Tapes and recordings you had already
            deleted and that are waiting in Recently Deleted are permanently
            deleted at the same time, and so are the recordings waiting in
            Recently Deleted on the phone where you delete your account.
            Recordings from those Tapes already stored on members’ iPhones are preserved when their devices synchronize. Members can save them to Photos, keep them as personal Tapes, or delete them. Recordings that were kept only in {site.name} Cloud cannot be recovered;
          </LI>
          <LI>
            recordings you added to somebody else’s Group Tape stay in that
            Tape, because they are part of that person’s memory, but they are no
            longer attributed to you;
          </LI>
          <LI>
            when you delete your account in {site.name} for Android, or in{" "}
            {site.name} 1.0.2 or later on iPhone, the Tapes and recordings stored
            in {site.name} on that device are deleted too, including any not yet
            backed up. Earlier iPhone versions (1.0.1 and before) leave them on
            the iPhone. Copies on any other device stay there until you delete
            them or remove the app, and videos you exported to your photo library
            or gallery are never deleted; and
          </LI>
          <LI>
            your subscription is not cancelled, because it is held by Apple or
            by Google Play. Cancel it in your Apple Account settings, or in
            the Google Play Store under Payments &amp; subscriptions.
          </LI>
        </UL>
        <P>
          You can also ask us to delete your account without using the app:
          see <A href="/delete-account">Delete your account</A>.
        </P>
        <P>
          When you use <strong className="text-ink">Delete Account</strong> and
          your account includes Sign in with Apple, {site.name} first asks Apple
          to revoke {site.name}’s access to your Sign in with Apple account.
          Once Apple confirms revocation, {site.name}’s access is revoked. If
          Apple cannot confirm it, nothing is deleted and the app asks you to
          try again. Only then does {site.name} delete your account and data as
          described above. If you sign in with Apple again later, it starts a
          new account. You can also check or remove {site.name} yourself: open
          the Settings app on your iPhone, tap your name, then tap Sign in with
          Apple (on some versions of iOS this is inside Sign-In &amp; Security).
          Apple explains this in{" "}
          <A href="https://support.apple.com/en-us/102571">
            Manage your apps with Sign in with Apple
          </A>
          .
        </P>
        <P>
          If your account uses only Sign in with Google, there is nothing at
          Apple to revoke, and {site.name} deletes your account and data as
          described above. If you sign in with Google again later, it starts a
          new account. Deleting your {site.name} account does not delete your
          Google Account. You can also check or remove {site.name}’s access
          yourself in your Google Account, under{" "}
          <A href="https://myaccount.google.com/connections">
            Third-party apps &amp; services
          </A>
          .
        </P>
        <P>
          Neither step cancels an App Store subscription. Cancel it separately
          in your Apple Account settings.
        </P>
      </>
    ),
  },
  {
    id: "choices",
    heading: "Your choices and controls",
    content: (
      <>
        <UL>
          <LI>
            <strong className="text-ink">Backup.</strong> Turn Back Up to{" "}
            {site.name} Cloud on or off, and choose whether backups may use
            cellular data, in Settings → {site.name} Cloud → Backup Settings.
          </LI>
          <LI>
            <strong className="text-ink">Your content.</strong> Delete a
            recording, a Tape or a Collection in the app; once Recently Deleted
            is available, recover a deleted Tape or recording from Settings →
            Recently Deleted within 30 days, or delete it permanently there with
            Delete Now (in {site.name} 1.0.2 for iPhone and 1.0.1 for Android,
            or later); remove a Tape from your
            device or download it again; and export a copy to Photos whenever
            you want one.
          </LI>
          <LI>
            <strong className="text-ink">Sharing.</strong> Choose whom to
            invite, cancel an invitation, remove a member from a Tape you own,
            choose whether each member may download and export the whole Tape,
            stop a Tape you own from accepting new recordings, turn a Tape’s
            share link on or off, or leave a Tape somebody else shared with you.
          </LI>
          <LI>
            <strong className="text-ink">Profile.</strong> Change your display
            name and photo in Settings → Profile → Edit Profile. Your username
            is fixed once claimed.
          </LI>
          <LI>
            <strong className="text-ink">Friends &amp; Family.</strong> Decline
            or cancel a request, or remove a connection, at any time.
          </LI>
          <LI>
            <strong className="text-ink">Notifications.</strong> Allow or
            withdraw notification permission in iOS Settings. In-app
            notifications continue to work without it.
          </LI>
          <LI>
            <strong className="text-ink">Permissions.</strong> Camera,
            microphone and Photos access can be granted or withdrawn at any time
            in iOS Settings, or on Android in Settings › Apps › {site.name}.
          </LI>
          <LI>
            <strong className="text-ink">Your plan.</strong> Use {site.name}{" "}
            Free, or subscribe to Premium. Change your billing period in the
            app, and view, change or cancel Premium in your Apple Account
            settings, or on Android in the Google Play Store under Payments
            &amp; subscriptions; see the <A href="/support">Support</A> page.
          </LI>
          <LI>
            <strong className="text-ink">Sign out and delete.</strong> Sign out
            in Settings → Profile, or delete your account as described above.
          </LI>
          <LI>
            <strong className="text-ink">Privacy requests.</strong> Depending on
            where you live, you may have rights to access, correct, delete or
            obtain a copy of personal information we hold about you, or to
            object to certain processing. Most of these you can exercise
            yourself in the app. For anything else, contact{" "}
            <Mail address={contact.privacyEmail} /> and we will respond as
            applicable law requires. Information we delete because you asked us
            to is deleted permanently and is not kept in Recently Deleted.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children’s privacy",
    content: (
      <>
        <P>
          {site.name} is intended for adults, in particular parents and family
          members recording their own memories, and is not directed to children.
          We do not knowingly create accounts for, or collect personal
          information from, children below the age at which they can agree to an
          online service in their country. Where a parent or guardian’s consent
          is required, they must be the one to accept our{" "}
          <A href="/terms">Terms of Service</A> and to supervise use of the app.
        </P>
        <P>
          Families often record children. A recording of a child made with{" "}
          {site.name} is handled exactly like any other recording: it belongs to
          the account that made it, it is protected in {site.name} Cloud on the
          same terms, and it is visible to other people only if that account
          shares the Tape.
        </P>
        <P>
          If you believe a child has created a {site.name} account or provided
          us with personal information, please contact{" "}
          <Mail address={contact.privacyEmail} /> so we can delete it.
        </P>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    content: (
      <>
        <P>
          Information travelling between the app and {site.name} Cloud is
          encrypted in transit. Access to {site.name} Cloud is enforced on the
          server for every request, so that your personal Tapes are reachable
          only by your account and a Group Tape only by its members, and a Tape
          you share with a link also by anyone who has that link. Recordings
          stream from {site.name} Cloud through short-lived links: in the app
          they are issued to your account and expire after two minutes, and on
          a shared Tape’s web page they are issued for that link only and stop
          working when the owner turns the link off. We hold no password for you,
          and we never see your payment details.
        </P>
        <P>
          Report notifications and operational alerts are sent by email. Email
          is not end-to-end encrypted, so our email delivery provider and our
          mailbox provider can process the contents of these messages in order
          to deliver and store them. For that reason, report emails carry only
          the details of the report and never your recordings. Access to the
          support mailbox is restricted to authorized {site.name} personnel and
          protected with multi-factor authentication.
        </P>
        <P>
          On your iPhone, {site.name}’s data benefits from the protections iOS
          applies to app data, such as the device passcode and platform-level
          file protection. Protecting your device with a strong passcode and
          keeping iOS up to date meaningfully protects the recordings stored in{" "}
          {site.name}.
        </P>
        <P>
          No app, website, or method of transmission or storage is completely
          secure, and we cannot guarantee that unauthorised access will never
          occur.
        </P>
      </>
    ),
  },
  {
    id: "international",
    heading: "International users and transfers",
    content: (
      <>
        <P>
          {site.name} is operated from {legal.governingState},{" "}
          {legal.governingCountry}. It is currently offered through the App
          Store in {formatList(availability.launchMarkets)}. We expect to add
          more countries over time, and will update this policy when we do.
        </P>
        <P>
          {site.name} Cloud (your account, your Tape details and the recordings
          you back up) is hosted for us by Supabase in the{" "}
          {legal.governingCountry}. Our other providers, named under{" "}
          <A href="/privacy#service-providers">Service providers</A>, may
          process the information they handle for us in the{" "}
          {legal.governingCountry} and in other countries where they operate.
          Those countries may have data protection laws that differ from your
          own. Where the law of your country requires it, we take reasonable
          steps to see that the information stays protected to a comparable
          standard, including under Australian Privacy Principle 8 and
          Information Privacy Principle 12 of New Zealand’s Privacy Act 2020.
        </P>
        <H3>Europe and the United Kingdom</H3>
        <P>
          {site.name} is not currently offered in the European Economic Area or
          the United Kingdom, and we do not target users there. If you write to
          us from those regions we will still handle your message carefully and
          honour the rights described below, but the app is not sold in your
          country yet.
        </P>
      </>
    ),
  },
  {
    id: "regional-rights",
    heading: "Regional privacy rights",
    content: (
      <>
        <P>
          Some of the rights below may not apply to you, and some may go further
          than the law of your country requires. We would rather offer them to
          everyone than make you prove where you live.
        </P>

        <H3>The United States</H3>
        <P>
          If you are in California, you may request to know, delete, or correct
          personal information we hold, and you may not be discriminated against
          for exercising those rights. We do not sell your personal information,
          and we do not share it for cross-context behavioural advertising, as
          those terms are defined by the CCPA as amended by the CPRA.
        </P>
        <P>
          A growing number of other states, including {legal.governingState},
          where {site.name} is registered, give residents comparable rights to
          access, correct, delete, and obtain a copy of their personal
          information. Write to us and we will honour them.
        </P>

        <H3>Canada</H3>
        <P>
          Under PIPEDA you may ask what personal information we hold about you,
          ask us to correct it, and challenge how we have handled it. If you are
          not satisfied with our response, you may complain to the Office of the
          Privacy Commissioner of Canada.
        </P>

        <H3>Australia</H3>
        <P>
          Under the Privacy Act 1988 and the Australian Privacy Principles you
          may request access to the personal information we hold about you and
          ask us to correct it. If you believe we have mishandled it, you may
          complain to us first, and then to the Office of the Australian
          Information Commissioner if you are not satisfied.
        </P>

        <H3>New Zealand</H3>
        <P>
          Under the Privacy Act 2020 you have the right to access the personal
          information we hold about you and to request correction. Complaints
          can be made to the Office of the Privacy Commissioner.
        </P>

        <H3>Everywhere else</H3>
        <P>
          Other countries and states grant similar rights. Write to{" "}
          <Mail address={contact.privacyEmail} /> and we will handle your
          request as the law that applies to you requires. We will not charge
          you for it except where the law allows, and we may need to verify your
          identity before acting.
        </P>

        <Callout title="Most of it is in your hands">
          <p>
            You can see, change, export and delete most of what {site.name}{" "}
            holds about you directly in the app: your Profile, your Tapes and
            recordings, your connections, and your account itself. We will help
            with anything the app does not let you do yourself.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    content: (
      <>
        <P>
          We may update this Privacy Policy as {site.name} changes or as the law
          requires. When we do, we will revise the “Last updated” date at the
          top of this page.
        </P>
        <P>
          If a change materially affects how information is handled, we will
          make reasonable efforts to tell you, for example in the app or on this
          website, before it takes effect.
        </P>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contact information",
    content: (
      <>
        <P>Questions about this policy, or about privacy in {site.name}:</P>
        <UL>
          <LI>
            Email: <Mail address={contact.privacyEmail} />
          </LI>
          {legal.entityAddress ? (
            <LI>Postal address: {legal.entityAddress}</LI>
          ) : null}
        </UL>
        <P>
          The data controller is {legal.entityName}, {legal.entityDescription}.
        </P>
      </>
    ),
  },
];
