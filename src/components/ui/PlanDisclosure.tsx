import { cn } from "@/lib/cn";

/**
 * The plan line beneath every main download call to action (owner, Dec 12,
 * 2026): Videflo is free to start and Premium is optional. It replaces
 * "Subscription required.", which stopped being true with Videflo Free.
 *
 * `detail` adds one sentence on what Free includes and what Premium adds. It
 * may only state what both stores' live builds offer: 5 GB of Videflo Cloud in
 * total on Free (free5gb1, Dec 16, 2026), shared by all of a person's Tapes;
 * Premium 50 GB in total, billed monthly or yearly. No
 * price, trial or lifetime claim.
 */
export function PlanDisclosure({
  className,
  detail = false,
}: {
  className?: string;
  detail?: boolean;
}) {
  return (
    <div
      data-plan-disclosure
      className={cn(
        "text-ink-muted text-sm leading-snug font-normal text-balance",
        className,
      )}
    >
      <p>Free to start. Premium is optional.</p>
      {detail ? (
        <p className="mt-1">
          Videflo Free includes 5&nbsp;GB of Videflo Cloud storage in total, and
          anyone you invite can join a Group Tape and add videos for free.
          Premium gives you 50&nbsp;GB, billed monthly or yearly.
        </p>
      ) : null}
    </div>
  );
}
