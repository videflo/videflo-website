/*
 * ============================================================================
 *  TERMS OF SERVICE — Videflo 1.0
 * ============================================================================
 *
 *  Written against the shipping product (Videflo 1.0, build 23): a required
 *  Videflo account (Sign in with Apple, or Sign in with Google from Videflo
 *  1.0.1), one auto-renewing monthly subscription
 *  that includes Videflo Cloud at a choice of storage capacities, automatic
 *  cloud protection of recordings, Shared Tapes with invited members, Delete
 *  Tape that removes a Tape everywhere, and Delete Account.
 *
 *  DRAFT REVISION (October 2026): subscription expiry and the 30-day cloud
 *  retention period, Shared Tape owner control and immediate deletion, the
 *  per-member "Allow Full Tape Download and Export" permission, and member
 *  deletion of their own recordings. Not yet approved or published.
 *
 *  REVISION (December 2026, Videflo 1.0.2 for iPhone / 1.0.1 for Android):
 *  Videflo Free and Premium (new section `plans`), Premium billed monthly or
 *  yearly (same storage and features per size), When Premium ends (replaces
 *  "If your subscription ends"; automatic deletion after the 30 days is OFF
 *  and the text says so), Recently Deleted (30 days), Collaborative Tape
 *  terminology, and Google Play alongside the App Store for billing,
 *  cancellation, refunds and restoring. No prices are printed here.
 *
 *  This is a drafting starting point, not legal advice, and it has not been
 *  reviewed by a lawyer. Before publication:
 *
 *    1. Have counsel review the entire document for the launch markets set in
 *       `availability.launchMarkets`: the United States, Canada, Australia and
 *       New Zealand. Pay particular attention to the content licence, the
 *       Shared Tape terms, the disclaimers, limitation of liability,
 *       indemnification, governing law and dispute-resolution sections. Note
 *       that the Australian Consumer Law and New Zealand's Consumer Guarantees
 *       Act create guarantees that CANNOT be excluded; the carve-outs for both
 *       are in the Disclaimers and Limitation of liability sections and must
 *       not be removed.
 *    2. Resolve every OWNER DECISION in `src/config/site.ts`. Nothing renders
 *       as a placeholder; a missing value is omitted.
 *    3. DECIDED (owner): informal resolution for 30 days, then exclusive venue
 *       in Utah, with an explicit carve-out preserving consumers' right to sue
 *       in their home country under their own mandatory law. No arbitration
 *       clause and no class-action waiver. Counsel still needs to confirm this
 *       is enforceable in each market.
 *    4. Confirm the subscription terms match App Store Connect: one monthly
 *       subscription, three storage capacities in one subscription group, no
 *       free trial, no introductory offer, no Family Sharing.
 *    5. Confirm compliance with Apple's required "minimum terms" for licensed
 *       applications (the EULA schedule in the Apple Developer Program
 *       agreement), including Apple as a third-party beneficiary.
 *    6. Update `legal.terms` in `src/config/site.ts` whenever the text changes.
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

export const termsSections: readonly LegalSection[] = [
  {
    id: "acceptance",
    heading: "Acceptance of terms",
    content: (
      <>
        <P>
          These Terms of Service (the “Terms”) are an agreement between you and{" "}
          {legal.entityName} (“{site.name}”, “we”, “us”) covering your use of
          the {site.name} app, {site.name} Cloud, and this website (together,
          the “Service”).
        </P>
        <P>
          By downloading, installing, signing in to, or using {site.name}, you
          agree to these Terms and to our <A href="/privacy">Privacy Policy</A>.
          If you do not agree, do not use the Service.
        </P>
      </>
    ),
  },
  {
    id: "eligibility",
    heading: "Eligibility",
    content: (
      <>
        <P>
          You must be old enough to form a binding contract in the country where
          you live, and at least the minimum age required by the App Store for
          this app, to use {site.name}. The minimum age differs by country: it
          is higher in some places, and several countries set a separate minimum
          age for consenting to online services.
        </P>
        <P>
          If you are under that age, you may use {site.name} only with the
          involvement of a parent or guardian, who accepts these Terms on your
          behalf and is responsible for your use of the app.
        </P>
        <P>
          If you use {site.name} on behalf of a household or family, you are
          responsible for making sure anyone who uses your device or your
          account follows these Terms.
        </P>
      </>
    ),
  },
  {
    id: "service-description",
    heading: "The Videflo service",
    content: (
      <>
        <P>
          {site.name} is an app for recording and keeping home videos. It lets
          you create a “Tape” for an event or chapter of life, add recordings to
          that Tape over time, watch a Tape as one continuous video, organise
          Tapes into Collections, and export copies of your Tapes to your photo
          library.
        </P>
        <P>
          With {site.name} Free, you can also have one Collaborative Tape in{" "}
          {site.name} Cloud. With Premium, a paid subscription, {site.name} also
          protects your personal Tapes in {site.name} Cloud, plays them back
          from {site.name} Cloud on any device you sign in to, and lets you have
          more Collaborative Tapes. On either plan, you can share a Tape with
          people you invite so that they can add their own recordings to it.
          See <A href="/terms#plans">{site.name} Free and Premium</A>.
        </P>
        <P>
          In the app, a Tape you share is called a{" "}
          <strong className="text-ink">Collaborative Tape</strong>. Earlier
          versions of {site.name}, and parts of these Terms, call it a{" "}
          <strong className="text-ink">Shared Tape</strong>. Both names mean the
          same thing.
        </P>
        <P>
          {site.name} is an app for iPhone and for Android phones. It does not
          currently offer an iPad, Mac or web version, and nothing in these
          Terms should be read as a commitment to build one.
        </P>
        <P>
          {site.name} is currently offered through the Apple App Store and
          Google Play in {formatList(availability.launchMarkets)}. We expect to
          add more countries over time. Pricing, currency, and the languages the
          app is offered in vary by region and can change. Being able to
          download {site.name} in your country is not a representation that it
          complies with any local requirement beyond those Apple or Google
          applies, and you are
          responsible for your own compliance with the law where you use it.
        </P>
      </>
    ),
  },
  {
    id: "accounts",
    heading: "Your account",
    content: (
      <>
        <P>
          {site.name} requires an account, created and accessed by signing in
          with Apple or with Google. You may create one account for yourself.
          You are responsible for everything that happens under your account,
          for keeping the Apple Account or Google Account you sign in with, and
          your device, secure, and for telling us promptly if you believe your
          account has been used without your permission. To keep using your
          account, sign in the same way each time: signing in a different way
          from before can create a separate account by mistake (the{" "}
          <A href="/privacy#information-we-process">Privacy Policy</A> explains
          when Apple and Google sign-ins lead to the same account). If that
          happens, email <Mail address={contact.supportEmail} /> so we can help
          you return to your original account.
        </P>
        <P>
          Your Profile (your display name, username and photo or avatar) is
          shown to other {site.name} users you interact with. You must not use a
          name, username or picture that impersonates somebody else, that you do
          not have the right to use, or that is offensive or unlawful. Usernames
          are unique and cannot be changed once claimed.
        </P>
        <P>
          You can sign out at any time, and you can permanently delete your
          account from within the app; see{" "}
          <A href="/terms#termination">Ending your account</A>.
        </P>
      </>
    ),
  },
  {
    id: "user-responsibilities",
    heading: "Your responsibilities",
    content: (
      <>
        <P>You are responsible for:</P>
        <UL>
          <LI>
            the device you use, its passcode, its storage space, and its
            backups;
          </LI>
          <LI>
            what you record, import and share, and for having the right and any
            necessary consent to record the people who appear in your videos and
            to share those videos with the people you invite;
          </LI>
          <LI>
            complying with the laws that apply where you record, including laws
            about recording other people and about audio recording; and
          </LI>
          <LI>
            keeping your own copies of anything you cannot afford to lose.{" "}
            {site.name} Cloud is a protective copy, not a guarantee; see{" "}
            <A href="/terms#videflo-cloud">{site.name} Cloud</A>.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "user-content",
    heading: "Your content",
    content: (
      <>
        <P>
          Your recordings, imported videos, Tapes, Collections, names, cover
          photos and Profile (together, your “Content”) are yours. You keep all
          rights in them. We claim no ownership of your Content.
        </P>
        <P>
          To provide the Service, we need your permission to handle your
          Content. You grant {legal.entityName} a worldwide, non-exclusive,
          royalty-free licence to store, copy, transmit, stream, display and
          otherwise process your Content solely as necessary to operate the
          Service for you and for the people you choose to share with, for
          example to keep a copy in {site.name} Cloud, to play a Tape back to
          you, to render an export you request, and to show a Shared Tape to its
          members. This licence exists only for that purpose, does not let us
          use your Content for advertising, promotion or training any model, and
          ends when you delete the Content (or, for Content in Recently
          Deleted, when it is permanently deleted) or your account, except to the extent
          it has been shared with others as described below or we are required
          by law to retain it. It also lets us review Content that has been
          reported and act on it as described in{" "}
          <A href="/terms#reporting-and-enforcement">
            Reporting, blocking and enforcement
          </A>
          .
        </P>
        <P>
          If you choose to send us content as part of a support request, you
          give us permission to use it only to help you with that request.
        </P>
      </>
    ),
  },
  {
    id: "videflo-cloud",
    heading: "Videflo Cloud",
    content: (
      <>
        <P>
          With Premium, while{" "}
          <strong className="text-ink">Back Up to {site.name} Cloud</strong> is
          on, each recording you make and its Tape details are copied to{" "}
          {site.name} Cloud. With {site.name} Free, personal Tapes stay on your
          device only and are not copied to {site.name} Cloud. The original file stays on your device and is never
          modified by a backup. You can turn backup off, and you can choose
          whether it may use cellular data, in the app’s Settings. Recordings
          you add to a Shared Tape work differently; see{" "}
          <A href="/terms#shared-tapes">Shared Tapes</A>.
        </P>
        <H3>Storage allowance</H3>
        <P>
          {site.name} Free includes up to 1 GB of {site.name} Cloud storage for
          your one Collaborative Tape, including its cover. Premium includes{" "}
          {subscription.includedStorageLabel}. Larger capacities are available
          as upgrades within the same subscription, at the price the App Store
          or Google Play shows you. Content waiting in Recently Deleted does not
          count toward your allowance. The owner of a Tape pays for that Tape’s storage, including recordings
          other members add to a Shared Tape. Recordings you add to somebody
          else’s Shared Tape count against their allowance, not yours.
        </P>
        <P>
          If your account is over its allowance, for example after moving to a
          smaller capacity, {site.name} keeps everything already stored and
          declines new uploads until you are within your allowance again. You
          will have at least {subscription.overAllowanceGraceDays} days to free
          up space or choose a larger capacity. {site.name} does not currently
          delete stored content automatically because an account is over its
          allowance; if that ever changes, we will give you notice and a
          reasonable opportunity to download or export your Content first.
          This is separate from what happens when Premium ends; see{" "}
          <A href="/terms#videflo-cloud">When Premium ends</A> below.
        </P>
        <H3>Removing and downloading</H3>
        <P>
          Once a Tape is fully protected in {site.name} Cloud, you may remove
          its files from your device to free space; the Tape then plays by
          streaming, and you may download it to your device again at any time. A
          copy on your device and a copy in {site.name} Cloud are two different
          things: playing a Tape from {site.name} Cloud does not put its files
          back on your device.
        </P>
        <Callout title="A protective copy, not a guarantee">
          <p>
            {site.name} Cloud materially reduces the chance of losing a memory,
            and we work to keep it reliable. It is still a service that depends
            on your device, your network, Apple, Google, and our providers, and
            it can
            be interrupted. Keep your own device backup, and export the Tapes
            you could not bear to lose. We are not responsible for loss of
            Content that was never uploaded, that was removed from your device
            before its upload completed, or that you deleted.
          </p>
        </Callout>
        <H3>When Premium ends</H3>
        <P>
          If you turn off automatic renewal, Premium stays active, with
          everything it includes, until the end of the period you have paid
          for. When your paid access ends, whether because Premium expired or
          was cancelled or refunded, your account moves to {site.name} Free.
          You can keep using {site.name}.
        </P>
        <P>
          <strong className="text-ink">Your device.</strong> {site.name} does
          not delete anything stored on your device because Premium ended.
          Deleting the app deletes it; see{" "}
          <A href="/terms#device-storage">Device storage</A>.
        </P>
        <P>
          <strong className="text-ink">The Tape you keep.</strong> You keep one
          Collaborative Tape, up to 1 GB including its cover, as your free
          Collaborative Tape. You choose it in the app. If you have not chosen
          by your deadline, {site.name} keeps your most recently updated
          Collaborative Tape that fits within 1 GB. If none fits, none is kept.
        </P>
        <P>
          <strong className="text-ink">Your other Tapes.</strong> Every other
          Tape you have in {site.name} Cloud, personal or Collaborative, stays
          available to play, download and export for 30 days from the end of
          your verified paid access, including any billing grace period the App
          Store or Google Play provides. The 30 days do not start when you turn
          off automatic renewal. During those 30 days, new uploads to your Tapes
          and new invitations and members are paused. We remind you in the app
          7 days and 1 day before your deadline, and show you the exact date
          and time. A Tape you removed from your device exists only in{" "}
          {site.name} Cloud, so download it or export it before the deadline if
          you want to keep it.
        </P>
        <P>
          <strong className="text-ink">After the deadline.</strong> The Tapes
          you did not keep are no longer available from {site.name} Cloud, for
          you or for their members, and their copies there may be permanently
          deleted. {site.name} does not yet delete them automatically, and we
          will tell you before we begin. When it does, they will not go to
          Recently Deleted and cannot be recovered. We do not promise to keep
          them after the deadline.
        </P>
        <P>
          <strong className="text-ink">Subscribing again.</strong> If you
          subscribe to Premium again before your deadline, you keep everything.
        </P>
        <P>
          <strong className="text-ink">If Premium had already ended.</strong>{" "}
          If your paid access ended before {site.name} Free became available on
          iPhone and Android, your 30 days began on the day it became
          available, not on the day your paid access ended.
        </P>
        <P>
          Collaborative Tapes follow their owner’s plan; see{" "}
          <A href="/terms#shared-tapes">Shared Tapes</A>.
        </P>
      </>
    ),
  },
  {
    id: "shared-tapes",
    heading: "Shared Tapes",
    content: (
      <>
        <P>
          You may invite other {site.name} users to a Tape you own, by username
          or by a single-use link sent as a text message. A person who accepts
          becomes a member of that Tape: they can watch the whole Tape and add
          their own recordings to it. Each person needs their own {site.name}{" "}
          account, but nobody needs Premium to join or add to a Collaborative
          Tape: a person on {site.name} Free can accept an invitation, watch
          the Tape and add recordings to it. Recordings any member adds count
          against the owner’s storage. Being connected to
          somebody in Friends &amp; Family does not, on its own, give them
          access to any of your Tapes.
        </P>
        <H3>If you own a Shared Tape</H3>
        <UL>
          <LI>
            You control it. You may cancel invitations, remove members, stop the
            Tape from accepting new recordings, choose whether each member may
            download and export the whole Tape, and delete the Tape.
          </LI>
          <LI>
            You may permanently delete a Shared Tape at any time with{" "}
            <strong className="text-ink">Delete for Everyone</strong>. Deletion takes
            effect immediately for every member, and members are not given
            advance notice. Once Recently Deleted is available, you can recover
            the Tape from it for 30 days, and after that it cannot be undone;
            before then, the deletion cannot be undone. It removes the Tape and every recording in it from{" "}
            {site.name}, including recordings other members added, copies
            downloaded to or stored on members’ devices inside {site.name}, and
            recordings that had not finished uploading. Do not delete a Tape
            that holds somebody else’s recordings without considering them.
          </LI>
          <LI>
            Recordings you make on your iPhone in your Shared Tape are kept in{" "}
            {site.name} Cloud rather than on your iPhone once their upload is
            confirmed, as described below.
          </LI>
          <LI>
            The Tape’s storage, including members’ recordings, counts against
            your allowance. If your allowance is full, or during the 30 days
            after your Premium ends, uploads to the Tape pause, and recordings
            members make in the meantime stay on their phones.
          </LI>
          <LI>
            You are responsible for whom you invite. Anyone who receives a link
            you send can join the Tape until the link is used.
          </LI>
        </UL>
        <H3>If you add a recording to somebody else’s Tape</H3>
        <UL>
          <LI>
            The Tape’s owner controls it. Your recording becomes part of that
            person’s Tape. Every member can watch it, and the owner can remove
            you from the Tape or delete the Tape, including your recordings, at
            any time and without notice to you.
          </LI>
          <LI>
            While you have access, you can watch the whole Shared Tape, and you
            can export the recordings you made yourself to Apple Photos. You can
            download or export the whole Tape only if its owner turns on{" "}
            <strong className="text-ink">
              Allow Full Tape Download and Export
            </strong>{" "}
            for you, and the owner can turn it off at any time.
          </LI>
          <LI>
            You may delete recordings you added. You cannot delete the Shared
            Tape or recordings other people added. The Tape’s owner can recover
            a recording you delete for 30 days.
          </LI>
          <LI>
            If you leave the Tape or delete your account, recordings you added
            stay in the Tape, because they are part of that person’s memory, but
            are no longer attributed to you. If you do not want a recording of
            yours to remain, delete it before you leave.
          </LI>
          <LI>
            Recordings you add to a Shared Tape are uploaded to {site.name}{" "}
            Cloud and then played from there. Once {site.name} confirms that the
            upload is complete and matches the recording, the copy on your
            iPhone is removed automatically. A recording whose upload has not
            finished, has failed or cannot be confirmed stays on your iPhone.
            Copies you download with Download to This iPhone, and videos in your
            photo library, are not removed this way.
          </LI>
          <LI>
            If the owner deletes the Shared Tape with Delete for Everyone, your
            recordings in it, and any
            copies of the Tape on your devices inside {site.name}, are removed
            too. Videos you have already exported to Apple Photos are not
            affected. If the owner recovers the Tape within 30 days, it returns
            with your recordings. If you want to keep a copy of a recording,
            export it to Apple Photos while you still have access.
          </LI>
          <LI>
            You grant the Tape’s owner and its members permission to watch the
            recordings you add, and the owner permission to keep them as part of
            the Tape, on the terms described here.
          </LI>
        </UL>
        <H3>Recordings kept only in {site.name} Cloud</H3>
        <P>
          Recordings in a Shared Tape are kept in {site.name} Cloud rather than
          on your iPhone once their upload is confirmed, so you can watch or
          export them only while you have access to the Tape. {site.name} does
          not keep a separate copy for you. What happens to them depends on
          what happens to the Tape:
        </P>
        <UL>
          <LI>
            <strong className="text-ink">Loss of access.</strong> If you leave
            the Tape or the owner removes you, you can no longer watch or export
            its recordings, including the ones you added, but they stay in the
            Tape. If the owner’s Premium ends, you can keep watching the Tape
            until the owner’s deadline described in{" "}
            <A href="/terms#videflo-cloud">When Premium ends</A>. After it, if
            the owner did not keep the Tape, it is no longer available to you.
          </LI>
          <LI>
            <strong className="text-ink">The owner uses Delete for Everyone.</strong>{" "}
            The Tape and every recording in it are deleted from {site.name} for
            every member, including copies on members’ phones inside{" "}
            {site.name}. Once Recently Deleted is available, the owner can
            recover it for 30 days, and after that it is permanently deleted;
            before then, it is permanently deleted when the owner deletes it.
          </LI>
          <LI>
            <strong className="text-ink">The owner deletes their account.</strong>{" "}
            The Tape and every recording in it are permanently deleted from{" "}
            {site.name} Cloud, and members lose access at once. Recordings from
            the Tape already stored on members’ iPhones are preserved when their
            devices synchronize; recordings that were kept only in {site.name}{" "}
            Cloud cannot be recovered.
          </LI>
          <LI>
            <strong className="text-ink">The owner’s Premium ends.</strong>{" "}
            Unless the owner keeps this Tape as their free Collaborative Tape,
            it is no longer available after the owner’s deadline, 30 days after
            their paid access ends, and may then be permanently deleted,
            together with every recording in it that was kept only in{" "}
            {site.name} Cloud, including yours. {site.name} does not yet do this
            automatically, and we will tell you before we begin.
          </LI>
        </UL>
        <P>
          Export any recording that matters to you to Apple Photos while you
          still have access. Videos in Apple Photos are not affected by any of
          these events.
        </P>
        <Callout title="A permission, not copy protection">
          <p>
            Allow Full Tape Download and Export controls what {site.name} lets a
            member do. It is not copy protection. Anyone who can watch a
            recording can capture it by other means, for example by recording
            their screen or filming it with another device. Share Tapes only
            with people you trust.
          </p>
        </Callout>
        <H3>If the owner’s Premium ends</H3>
        <P>
          The owner’s account moves to {site.name} Free. Members can keep
          watching the Collaborative Tape until the owner’s deadline, 30 days
          after the owner’s paid access ends, but uploads, invitations and new
          members pause. If the owner keeps the Tape as their free
          Collaborative Tape and it fits within 1 GB, it carries on after the
          deadline. Otherwise, after the deadline it is no longer available to
          members, and its {site.name} Cloud copy, including recordings other
          members added, may be permanently deleted; {site.name} does not yet do
          this automatically, and we will tell you before we begin. If the
          owner subscribes to Premium again before the deadline, the Tape
          carries on as it was. If a member’s own Premium ends, the Tape is
          unaffected for everyone else, and the recordings that member added
          stay in it.
        </P>
        <P>
          You are responsible for every recording you add to a Shared Tape and
          for the people you invite. You must only add recordings you have the
          right to share and that follow{" "}
          <A href="/terms#acceptable-use">Acceptable use</A>, and you must not
          use a Shared Tape to harass, deceive or harm anybody. We may remove
          content, restrict an account’s use of {site.name} Cloud, or terminate
          an account that breaches these Terms.
        </P>
      </>
    ),
  },
  {
    id: "device-storage",
    heading: "Device storage",
    content: (
      <>
        <P>
          Recordings are written to your device first. Video files are large,
          and it is your responsibility to keep enough free storage for the
          recordings you make. {site.name} warns you while you record if space
          is running low, and it lets you free space by removing Tapes that are
          already protected in {site.name} Cloud.
        </P>
        <P>
          Deleting the {site.name} app removes the recordings stored on that
          device. It does not delete your account, your Content in {site.name}{" "}
          Cloud, or your subscription.
        </P>
        <P>
          {site.name} also removes recordings from your device in the cases
          described in <A href="/terms#shared-tapes">Shared Tapes</A>: once the
          upload of a recording you added to a Shared Tape is confirmed
          complete, and when the owner of a Shared Tape uses Delete for
          Everyone. Copies you download with Download to This iPhone are not
          removed after an upload. When you delete a recording or a Tape that
          was never backed up, {site.name} keeps it on that device in Recently
          Deleted for 30 days, or less if the device runs low on storage, and
          then removes it.
        </P>
      </>
    ),
  },
  {
    id: "plans",
    heading: "Videflo Free and Premium",
    content: (
      <>
        <P>{site.name} has two plans.</P>
        <P>
          <strong className="text-ink">{site.name} Free</strong> costs nothing.
          With it you can:
        </P>
        <UL>
          <LI>
            record, continue and import personal Tapes, which are kept on your
            device and are not copied to {site.name} Cloud;
          </LI>
          <LI>watch your Tapes and export them to your photo library;</LI>
          <LI>
            own one Collaborative Tape, with up to 1 GB of {site.name} Cloud
            storage, including its cover; and
          </LI>
          <LI>
            join other people’s Collaborative Tapes when they invite you, watch
            them, and add your own recordings to them.
          </LI>
        </UL>
        <P>
          Each account gets one free Collaborative Tape, once: the first
          Collaborative Tape you create on {site.name} Free. It stays a
          Collaborative Tape. It is used up when that Tape is created, and
          deleting the Tape, or its permanent deletion, does not give you
          another. Once Recently Deleted is available, you can recover the same
          Tape from it within 30 days, and recovering it does not use up another.
          When your free Collaborative Tape reaches 1 GB, uploads to it pause
          until there is room again, and recordings made in the meantime stay
          on the phones that made them.
        </P>
        <P>
          Personal Tapes on {site.name} Free exist only on your device. If you
          lose or replace the device, or delete the app, they are lost unless
          you exported them or kept your own device backup.
        </P>
        <P>
          <strong className="text-ink">Premium</strong> is a paid,
          auto-renewing subscription, bought through the Apple App Store or
          Google Play. It includes {subscription.includedStorageLabel} of{" "}
          {site.name} Cloud storage, with larger capacities available, backs up
          your personal Tapes to {site.name} Cloud, and lets you have more
          Collaborative Tapes within your storage.
        </P>
        <P>
          We may change what each plan includes, as described in{" "}
          <A href="/terms#availability">Service availability and changes</A>.
        </P>
      </>
    ),
  },
  {
    id: "subscriptions",
    heading: "Subscriptions",
    content: (
      <>
        <P>
          You do not need to pay to use {site.name}; see{" "}
          <A href="/terms#plans">{site.name} Free and Premium</A>. Premium is
          sold as an auto-renewable subscription through the Apple App Store
          and Google Play, and includes {site.name} Cloud storage. The same
          subscription is offered at more than one storage capacity, and each
          capacity may be billed monthly or, where offered, yearly. The storage
          and features of a capacity are the same whichever billing period you
          choose; only the billing period differs. Moving between capacities or
          billing periods is a change to your existing subscription, not a
          second subscription.
        </P>
        <P>
          The price and billing period that apply to you are the ones shown to
          you by Apple or Google Play at the moment of purchase. Prices are set
          and displayed by the store, are charged in your local currency, and
          may differ by region and change over time.
        </P>
        <P>
          {site.name} does not currently offer a free trial, an introductory
          offer, or Family Sharing. {site.name} Free is a plan, not a trial. If
          any of these is made available in future, its terms will be shown by
          the store before you purchase.
        </P>
      </>
    ),
  },
  {
    id: "billing",
    heading: "Billing and automatic renewal",
    content: (
      <>
        <UL>
          <LI>
            Payment is charged to your Apple Account, or on Android to your
            Google Account through Google Play, at confirmation of purchase.
          </LI>
          <LI>
            A subscription renews automatically for the same period (a month or
            a year) unless you cancel it at least 24 hours before the end of the
            current period.
          </LI>
          <LI>
            The store charges you for the renewal before the end of the current
            period, within the time its own terms allow, at the then-current
            price for your capacity and billing period.
          </LI>
          <LI>
            Changing to a larger capacity takes effect when the store processes
            the change, and the store credits or prorates what is left of your
            current period under its own rules. Changing to a smaller capacity,
            or between monthly and yearly billing at the same capacity, takes
            effect at your next renewal; until then you keep the allowance you
            have paid for.
          </LI>
          <LI>
            Apple and Google manage billing, receipts, and renewal notices. We
            do not process or store your payment details.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "cancellation",
    heading: "Cancellation",
    content: (
      <>
        <P>
          You can cancel at any time in your Apple Account subscription settings
          on your iPhone, or on Android in the Google Play Store under Payments
          &amp; subscriptions. Cancelling stops future renewals; your
          subscription remains active until the end of the period you have
          already paid for. After that, your account moves to {site.name} Free,
          as described in{" "}
          <A href="/terms#videflo-cloud">When Premium ends</A>.
        </P>
        <P>
          Deleting the {site.name} app, signing out, or deleting your{" "}
          {site.name} account does not cancel a subscription. The subscription
          is held in your Apple Account or Google Account, so it must be
          cancelled there. The{" "}
          <A href="/support">Support</A> page explains where to find it.
        </P>
      </>
    ),
  },
  {
    id: "refunds",
    heading: "Refunds",
    content: (
      <>
        <P>
          Purchases made through the App Store are billed by Apple, and refunds
          are handled by Apple under Apple’s policies. Purchases made through
          Google Play are billed by Google, and refunds are handled under Google
          Play’s policies. We are not able to issue a refund for a store
          purchase ourselves.
        </P>
        <P>
          To request a refund, use Apple’s “Report a Problem” process or contact
          Apple Support, or on Android request it through Google Play. If you
          believe something in {site.name} is not working
          as it should, please also write to{" "}
          <Mail address={contact.supportEmail} /> so we can try to fix it.
        </P>
        <P>
          A refund ends your paid access. When it does, your account moves to{" "}
          {site.name} Free, as described in{" "}
          <A href="/terms#videflo-cloud">When Premium ends</A>.
        </P>
      </>
    ),
  },
  {
    id: "restore-purchases",
    heading: "Restore Purchases",
    content: (
      <>
        <P>
          Your subscription belongs to the Apple Account or Google Account you
          bought it with. If you reinstall {site.name} or set up a new phone,
          sign in to your {site.name} account the same way as before (with Apple
          or with Google) and, if the subscription screen appears, use{" "}
          <strong className="text-ink">Restore Purchases</strong> to restore an
          eligible active subscription bought with the same store account.
        </P>
        <P>
          Restoring a purchase restores access. Your Tapes come back separately,
          from {site.name} Cloud, when you sign in to the same {site.name}{" "}
          account; recordings that were never backed up exist only on the phone
          that made them.
        </P>
      </>
    ),
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    content: (
      <>
        <P>
          {site.name} has zero tolerance for objectionable content and abusive
          users. Objectionable content includes material that is sexually
          explicit, pornographic, violent or gory, hateful, harassing,
          threatening, defamatory or illegal, or that exploits or endangers a
          child. Abusive behavior includes harassing, bullying, threatening,
          intimidating, stalking or impersonating anybody, and contacting
          somebody again after they have made clear they do not want to hear
          from you.
        </P>
        <P>You agree not to:</P>
        <UL>
          <LI>
            create, add, share or invite people to view objectionable content,
            including in a Shared Tape, a recording you add to somebody else’s
            Shared Tape, a Tape title, a display name, a username or a profile
            photo;
          </LI>
          <LI>
            harass, bully, threaten, intimidate, stalk or otherwise abuse
            anybody, or encourage others to do so;
          </LI>
          <LI>
            post or share content that promotes hatred or violence against
            people based on race, ethnicity, national origin, religion,
            disability, sex, gender identity, sexual orientation or age;
          </LI>
          <LI>
            use {site.name} to record or share anyone unlawfully or without
            required consent;
          </LI>
          <LI>
            use {site.name} to create, store or share content that is illegal,
            or that exploits or endangers a child;
          </LI>
          <LI>
            use invitations, Friends &amp; Family requests or Shared Tapes to
            harass, deceive, impersonate or harm anybody, or send invitations to
            people who have not agreed to receive them;
          </LI>
          <LI>
            access or attempt to access another person’s account, Tape or
            Content without their permission;
          </LI>
          <LI>
            reverse engineer, decompile, or attempt to extract the source code
            of the app, except to the extent that applicable law expressly
            permits it;
          </LI>
          <LI>
            interfere with or attempt to circumvent security, storage
            allowances, licensing, or purchase verification; or
          </LI>
          <LI>
            copy, resell, sublicense, or redistribute the app or any part of it.
          </LI>
        </UL>
        <P>
          Breaking these rules may lead to the action described in{" "}
          <A href="/terms#reporting-and-enforcement">
            Reporting, blocking and enforcement
          </A>
          .
        </P>
        <P>
          Recording laws differ sharply between countries and, in the United
          States, between states. Some require the consent of everyone being
          recorded, particularly for audio. You are responsible for knowing and
          following the rules that apply where you are recording.
        </P>
      </>
    ),
  },
  {
    id: "reporting-and-enforcement",
    heading: "Reporting, blocking and enforcement",
    content: (
      <>
        <H3>Reporting</H3>
        <P>
          If you see content or behavior that breaks these Terms, report it in
          the app. You can report a person, a Shared Tape, or a recording that
          somebody else added to a Shared Tape you belong to. When you report,
          you choose a reason and can add details. Reports go to {site.name},
          not to the person you report, and we do not tell that person who
          reported them. You can also contact us using the details in{" "}
          <A href="/terms#contact">Contact information</A>. If somebody is in
          immediate danger, contact your local emergency services first.
        </P>
        <H3>Blocking</H3>
        <P>
          You can block another {site.name}{" "}user from the menu beside their name
          in Friends &amp; Family and its search results, in Together, among a
          Shared Tape’s members, or on an invitation they sent you, and when you
          report them. Once you block somebody, neither of you can find the
          other in search, send the other a Friends &amp; Family request, invite
          the other to a Tape, or join a Tape the other owns, and neither of you
          receives notifications about the other. Blocking also ends any Friends
          &amp; Family connection between you and cancels pending Tape
          invitations between you. The person you block is not told. Tapes you
          already share stay as they are: you both keep access to them and
          everything in them. You can leave a Shared Tape at any time, and you
          can remove somebody from a Shared Tape you own. You can unblock
          somebody from Blocked People in your Profile; unblocking does not
          restore a connection or invitation that ended when you blocked them.
        </P>
        <H3>How we review reports and enforce these Terms</H3>
        <P>
          We review reports and decide what action to take. {site.name} does not
          monitor or automatically scan your recordings or Tapes. When a report
          cannot be decided otherwise, an authorized member of the {site.name}{" "}
          team may view the Profile, Tape or recording that was reported, and
          only what is needed to decide the report. To keep {site.name} safe, we
          may also prevent certain words from being used in display names,
          usernames and Shared Tape titles.
        </P>
        <P>
          If we decide that content or behavior breaks these Terms, we may,
          without notice and at our discretion:
        </P>
        <UL>
          <LI>
            remove the content, which can mean deleting the entire Shared Tape
            that contains it, including other people’s recordings in it;
          </LI>
          <LI>restrict an account’s use of {site.name} Cloud;</LI>
          <LI>terminate an account permanently; and</LI>
          <LI>
            preserve information and report it to the appropriate authorities
            where the law requires it or where we believe somebody is at risk.
          </LI>
        </UL>
        <P>
          We review user reports promptly and take appropriate action when
          content or behavior violates our Terms. Not every report leads to
          action.
        </P>
      </>
    ),
  },
  {
    id: "export",
    heading: "Export controls and sanctions",
    content: (
      <>
        <P>
          {site.name} is provided from the {legal.governingCountry} and is
          subject to its export control and sanctions laws, as well as those of
          any other country that applies to you.
        </P>
        <P>By using {site.name}, you confirm that:</P>
        <UL>
          <LI>
            you are not located in, and are not ordinarily resident in, a
            country or territory subject to comprehensive{" "}
            {legal.governingCountry} sanctions;
          </LI>
          <LI>
            you are not listed on any {legal.governingCountry} government list
            of prohibited or restricted parties; and
          </LI>
          <LI>
            you will not export, re-export, or transfer {site.name} in breach of
            those laws.
          </LI>
        </UL>
        <P>
          Apple applies its own controls on where the App Store distributes
          apps, which operate independently of these Terms.
        </P>
      </>
    ),
  },
  {
    id: "language",
    heading: "Language",
    content: (
      <P>
        These Terms are written in English. If we provide a translation, it is
        offered for convenience only, and the English version governs to the
        extent the two conflict, except where the law of your country requires
        otherwise, in which case the version in your language governs.
      </P>
    ),
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property",
    content: (
      <>
        <P>
          The {site.name} app, {site.name} Cloud, this website, the {site.name}{" "}
          name and wordmark, the built-in avatars, and the design, text, and
          graphics we create are owned by {legal.entityName} and protected by
          intellectual property laws.
        </P>
        <P>
          We grant you a personal, limited, non-exclusive, non-transferable,
          revocable licence to use one copy of the app on Apple-branded devices
          you own or control, as permitted by the App Store Terms of Service,
          for your own non-commercial use. No other rights are granted.
        </P>
      </>
    ),
  },
  {
    id: "feedback",
    heading: "Feedback",
    content: (
      <P>
        If you send us ideas, suggestions, or feature requests, we may use them
        to improve {site.name} without any obligation, payment, or
        confidentiality, and without giving you any rights in the result. Please
        do not send us anything you consider confidential or that you do not
        want us to use.
      </P>
    ),
  },
  {
    id: "third-party",
    heading: "Third-party services",
    content: (
      <>
        <P>
          {site.name} is distributed by Apple and uses Apple services for
          downloads, sign-in, purchases, restoring purchases and notification
          delivery. Your use of the App Store and your Apple Account is governed
          by Apple’s terms, not ours. On Android, {site.name} is distributed
          through Google Play, which also handles purchases, and your use of
          Google Play is governed by Google’s terms, not ours.
        </P>
        <P>
          If you choose to sign in with Google, Google provides that sign-in.
          Your use of your Google Account is governed by Google’s terms, not
          ours.
        </P>
        <P>
          You acknowledge that Apple has no obligation to provide maintenance or
          support for {site.name}, and that Apple is a third-party beneficiary
          of these Terms and may enforce them against you.
        </P>
        <P>
          {site.name} Cloud runs on infrastructure provided by third parties,
          and our subscription records are held by a subscription infrastructure
          provider; both are named in the{" "}
          <A href="/privacy#service-providers">Privacy Policy</A>. They act on
          our behalf, and these Terms are between you and us alone.
        </P>
      </>
    ),
  },
  {
    id: "availability",
    heading: "Service availability and changes",
    content: (
      <>
        <P>
          We may add, change, or remove features, change the storage capacities
          we offer, or stop offering {site.name} altogether. We may also stop
          supporting older versions of iOS or Android. {site.name} Cloud may occasionally
          be unavailable for maintenance or for reasons outside our control; the
          app is built so that recording and watching Tapes already on your
          device continue to work without a connection.
        </P>
        <P>
          If we discontinue the Service or {site.name} Cloud, we will make
          reasonable efforts to give you notice and a reasonable period to
          download your Tapes to your device or export them to your photo
          library before anything is removed.
        </P>
      </>
    ),
  },
  {
    id: "disclaimers",
    heading: "Disclaimers",
    content: (
      <>
        <P>
          The Service is provided “as is” and “as available”, without warranties
          of any kind, whether express, implied, or statutory, including any
          implied warranties of merchantability, fitness for a particular
          purpose, and non-infringement.
        </P>
        <P>
          We do not warrant that the Service will be uninterrupted, error-free,
          or free from data loss, that a recording, upload, download or export
          will always succeed, or that a recording, Tape or Content in{" "}
          {site.name} Cloud will be preserved. You are responsible for your own
          backups.
        </P>
        <P>
          Some jurisdictions do not allow the exclusion of certain warranties,
          so some of the above may not apply to you, and nothing in these Terms
          limits rights you have under mandatory consumer protection law.
        </P>
        <Callout title="Australia and New Zealand">
          <p>
            Nothing in these Terms excludes, restricts, or modifies any
            guarantee, right, or remedy you have under the Australian Consumer
            Law or, in New Zealand, the Consumer Guarantees Act 1993 and the
            Fair Trading Act 1986, where those laws apply to you. Those
            guarantees cannot be excluded. Where we are permitted to limit our
            liability for a breach of them, our liability is limited to
            re-supplying the Service or paying the cost of having it
            re-supplied.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    content: (
      <>
        <P>
          To the maximum extent permitted by law, {legal.entityName} will not be
          liable for any indirect, incidental, special, consequential,
          exemplary, or punitive damages, or for any loss of data, recordings,
          or memories, loss of profits, or loss of goodwill, arising out of or
          relating to your use of the Service.
        </P>
        <P>
          To the maximum extent permitted by law, our total liability for all
          claims relating to the Service is limited to the greater of the amount
          you paid us (or paid Apple for {site.name}) in the twelve months
          before the claim, or twenty-five United States dollars (US$25).
        </P>
        <P>
          These limits apply even if we have been advised of the possibility of
          such damages, and even if a limited remedy fails of its essential
          purpose. Some jurisdictions do not allow certain limitations, so parts
          of this section may not apply to you.
        </P>
        <P>
          Nothing in this section limits liability that cannot be limited by
          law, including liability for death or personal injury caused by
          negligence, for fraud, and for any consumer guarantee that applicable
          law says cannot be excluded, such as those under the Australian
          Consumer Law and New Zealand’s Consumer Guarantees Act 1993.
        </P>
      </>
    ),
  },
  {
    id: "indemnification",
    heading: "Indemnification",
    content: (
      <P>
        You agree to indemnify and hold harmless {legal.entityName} and its
        officers, employees, and agents from any claims, damages, liabilities,
        costs, and expenses (including reasonable legal fees) arising out of
        your use of the Service, your Content, the Content you share or add to
        somebody else’s Tape, or your breach of these Terms, including a claim
        brought by someone who appears in a recording you made or shared.
      </P>
    ),
  },
  {
    id: "termination",
    heading: "Ending your account",
    content: (
      <>
        <P>
          You may stop using {site.name} at any time. Signing out leaves your
          account and your Content in {site.name} Cloud as they are. Deleting
          the app removes the recordings on that device only.
        </P>
        <P>
          <strong className="text-ink">Delete Account</strong>, in the app’s
          Settings, permanently deletes your account and every Tape you own in{" "}
          {site.name} Cloud, including every Shared Tape you own and the
          recordings other people contributed to it. This takes effect
          immediately, there is no recovery period, and the members of those Shared Tapes
          lose access to them at once. Content waiting in Recently Deleted is
          deleted at the same time. Recordings from those Tapes already stored on members’ iPhones are preserved when their devices synchronize. Members can save them to Photos, keep them as personal Tapes, or delete them. Recordings that were kept only in {site.name} Cloud cannot be recovered. Recordings you added to somebody else’s
          Shared Tape
          remain in that Tape without attribution. In {site.name} for Android,
          and in {site.name} 1.0.2 or later on iPhone, the Tapes and recordings
          stored in {site.name} on that device are deleted too; videos you
          exported to your photo library are not. Your subscription is not
          cancelled;
          cancel it separately in your Apple Account settings or in Google Play.
          Deletion cannot
          be undone.
        </P>
        <P>
          We may restrict your use of {site.name} Cloud or terminate your
          account if you materially breach these Terms, including the
          zero-tolerance rules in{" "}
          <A href="/terms#acceptable-use">Acceptable use</A>, if we are required
          to do so by law, or if we discontinue the Service as described above.
          Sections that by their nature should survive termination continue to
          apply, including your content licence to the extent Content remains in
          other people’s Shared Tapes, intellectual property, disclaimers,
          limitation of liability, and indemnification.
        </P>
      </>
    ),
  },
  {
    id: "governing-law",
    heading: "Governing law",
    content: (
      <>
        <P>
          {legal.entityName} is {legal.entityDescription}. These Terms and any
          dispute arising out of them are governed by the laws of the State of{" "}
          {legal.governingState}, {legal.governingCountry}, excluding its
          conflict-of-laws rules.
        </P>
        <Callout title="This does not take away your local consumer rights">
          <p>
            If you are a consumer, you keep the protection of the mandatory
            consumer-law rules of the country where you live, and nothing in
            these Terms limits them. Where those rules conflict with{" "}
            {legal.governingState} law, the mandatory rules of your country
            apply. That includes, without limitation, the Australian Consumer
            Law, New Zealand’s Consumer Guarantees Act 1993, and Canadian
            provincial consumer-protection legislation.
          </p>
        </Callout>
        <P>
          The United Nations Convention on Contracts for the International Sale
          of Goods does not apply to these Terms.
        </P>
      </>
    ),
  },
  {
    id: "disputes",
    heading: "Dispute resolution",
    content: (
      <>
        <H3>Talk to us first</H3>
        <P>
          If something goes wrong, please contact us at{" "}
          <Mail address={contact.legalEmail} /> before starting formal
          proceedings, and describe the problem and the outcome you are looking
          for. We will make a genuine effort to resolve it with you within 30
          days. Most problems are settled this way, and it costs neither of us
          anything.
        </P>

        <H3>If that does not resolve it</H3>
        <P>
          Any dispute that is not resolved informally will be brought
          exclusively in {legal.venue}, and you and {legal.entityName} each
          consent to the personal jurisdiction of those courts,{" "}
          <strong className="text-ink">
            except where the paragraph below gives you a different right.
          </strong>
        </P>

        <Callout title="Consumers may sue where they live">
          <p>
            If you are a consumer, nothing above prevents you from bringing
            proceedings in the courts of the country where you live, or from
            relying on any mandatory consumer-protection law of that country.
            You may also complain to your local consumer-protection regulator,
            for example the ACCC in Australia, the Commerce Commission in New
            Zealand, or your provincial consumer affairs office in Canada. We do
            not require you to arbitrate, and these Terms contain no
            class-action waiver.
          </p>
        </Callout>

        <P>
          Purchases are made from Apple rather than from us, so a dispute about
          billing, a charge, or a refund is generally between you and Apple. See{" "}
          <A href="/terms#refunds">Refunds</A>.
        </P>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    content: (
      <>
        <P>
          We may update these Terms as {site.name} changes or as the law
          requires. When we do, we will revise the “Last updated” date at the
          top of this page.
        </P>
        <P>
          If a change is material, we will make reasonable efforts to notify you
          before it takes effect. Continuing to use {site.name} after a change
          takes effect means you accept the updated Terms.
        </P>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contact information",
    content: (
      <>
        <P>Questions about these Terms:</P>
        <UL>
          <LI>
            Email: <Mail address={contact.legalEmail} />
          </LI>
          {legal.entityAddress ? (
            <LI>Postal address: {legal.entityAddress}</LI>
          ) : null}
        </UL>
        <P>
          {legal.entityName}, {legal.entityDescription}.
        </P>
      </>
    ),
  },
];
