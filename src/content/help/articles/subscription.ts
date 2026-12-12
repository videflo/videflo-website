import type { HelpArticle } from "../types";

export const subscriptionArticles: readonly HelpArticle[] = [
  {
    slug: "free-and-premium",
    title: "Videflo Free and Premium, and what happens when Premium ends",
    description:
      "What you get for free, what Premium adds, and what happens to your Tapes if Premium ends.",
    category: "subscription",
    keywords: [
      "free",
      "free plan",
      "premium",
      "upgrade",
      "downgrade",
      "lapse",
      "expired",
      "cancelled",
      "refund",
      "keep tape",
      "free tape",
      "1 gb",
      "50 gb",
      "deadline",
      "guest",
      "yearly",
      "annual",
    ],
    overview: [
      "Videflo has two plans. **Videflo Free** costs nothing. **Premium** is a subscription that backs up your personal Tapes to Videflo Cloud and gives you more room.",
      "Your phone's copies are yours on either plan. Nothing on your phone is ever removed because of your plan.",
    ],
    sections: [
      {
        id: "free",
        heading: "Videflo Free",
        blocks: [
          {
            kind: "list",
            items: [
              "**Record, continue and import** personal Tapes. They're kept on your phone.",
              "**Watch and export** any Tape on your phone to Photos.",
              "**One Collaborative Tape**, with up to **1 GB** in Videflo Cloud, including its cover. Invite family, and everyone can add to it.",
              "**Join other people's Tapes** when they invite you, watch them, and add your own recordings.",
            ],
          },
          {
            kind: "warning",
            title: "Personal Tapes on Free live only on your phone",
            text: [
              "They aren't backed up to Videflo Cloud. If the phone is lost or replaced, or you delete the app, they go with it. Export the ones that matter to Photos, and keep your phone backup switched on.",
            ],
          },
        ],
      },
      {
        id: "free-collaborative-tape",
        heading: "Your free Collaborative Tape",
        blocks: [
          {
            kind: "list",
            items: [
              "Every account gets **one** free Collaborative Tape, once: the first Collaborative Tape you make on Videflo Free. It stays a Collaborative Tape.",
              "Deleting it doesn't give you a new one. You can still recover the same Tape from **Recently Deleted** within 30 days.",
              "Everything in it counts toward its 1 GB, including recordings members add and its cover photo.",
              "When it's full, uploads to it pause. New recordings stay on the phones that made them, and members see **Uploads to this Tape are paused**.",
            ],
          },
        ],
      },
      {
        id: "joining",
        heading: "Joining someone else's Tape",
        blocks: [
          {
            kind: "text",
            text: "You don't need Premium to be a guest. With an invitation you can join, watch, and add recordings on Videflo Free. Joining doesn't use up your own free Collaborative Tape.",
          },
          {
            kind: "text",
            text: "Your recordings count against the owner's storage, not yours. If the owner's uploads are paused, your new recordings stay on your phone and say **Uploads to this Tape are paused**.",
          },
        ],
      },
      {
        id: "premium",
        heading: "Premium",
        blocks: [
          {
            kind: "list",
            items: [
              "**50 GB** of Videflo Cloud, with **100 GB** and **250 GB** available in **Get More Storage**.",
              "**Automatic backup** of your personal Tapes, so they survive a lost or replaced phone.",
              "**More Collaborative Tapes**, as many as your storage holds.",
            ],
          },
          {
            kind: "text",
            text: "Premium is a subscription, bought from Apple on iPhone or from Google Play on Android. Each storage size can be billed monthly or, where it's offered, yearly; the storage and features are the same, and only the billing period differs. It renews automatically until you cancel, and you cancel in the store, not in Videflo.",
          },
        ],
      },
      {
        id: "premium-ends",
        heading: "What happens when Premium ends",
        blocks: [
          {
            kind: "text",
            text: "Whether it expired, you cancelled, or it was refunded, your account moves to Videflo Free. You can keep using Videflo.",
          },
          {
            kind: "steps",
            steps: [
              {
                title: "**Your phone is untouched.**",
                detail:
                  "Every Tape on your phone stays, and you can keep recording, watching and exporting.",
              },
              {
                title: "**You keep one Collaborative Tape** in Videflo Cloud.",
                detail:
                  "Up to 1 GB including its cover. Choose it with **Choose Tape to Keep**.",
              },
              {
                title: "**Your other cloud Tapes get 30 days.**",
                detail:
                  "Personal and Collaborative, they stay available to play, download and export for 30 days from the day Premium ended. Videflo shows the exact deadline. During those 30 days, new uploads and new invitations to your Tapes are paused.",
              },
              {
                title:
                  "**We remind you** 7 days and 1 day before the deadline.",
              },
              {
                title:
                  "**After the deadline**, the Tapes you didn't keep are no longer available from Videflo Cloud.",
                detail:
                  "Videflo doesn't delete them automatically yet, and we'll tell you before we start. When we do, they won't go to Recently Deleted first.",
              },
            ],
          },
          {
            kind: "warning",
            title: "Tapes that live only in Videflo Cloud",
            text: [
              "If you removed a Tape from your phone, its only copy is in Videflo Cloud. Download it to your phone, or export it to Photos, before the deadline.",
            ],
          },
        ],
      },
      {
        id: "no-choice",
        heading: "If you don't choose",
        blocks: [
          {
            kind: "text",
            text: "Videflo keeps your most recently updated Collaborative Tape that fits within 1 GB. If none of them fits, none is kept.",
          },
        ],
      },
      {
        id: "members",
        heading: "The people on your Tapes",
        blocks: [
          {
            kind: "text",
            text: "Members can keep watching your Collaborative Tapes until your deadline. After it, a Tape you didn't keep is no longer available to them, including recordings they added that were only in Videflo Cloud. If they'd like a copy, tell them before the deadline so they can export their recordings.",
          },
        ],
      },
      {
        id: "changing-your-mind",
        heading: "Changing your mind",
        blocks: [
          {
            kind: "text",
            text: "Subscribe to Premium again before the deadline and you keep everything, exactly as it was.",
          },
        ],
      },
      {
        id: "ended-before",
        heading: "If Premium ended before Videflo Free arrived",
        blocks: [
          {
            kind: "text",
            text: "If your Premium had already ended before Videflo Free became available, your 30 days started on the day it became available, not on the day your Premium ended. Update Videflo to choose the Tape you keep.",
          },
        ],
      },
    ],
    tips: [
      "Choose your kept Tape early rather than leaving it to the deadline.",
      "Use **Manage Storage** to see how big each Tape is before you choose.",
      "Export anything you'd hate to lose to Photos. A copy in Photos is never touched by Videflo.",
    ],
    faqs: [
      {
        question: "Is Videflo Free a trial?",
        answer: ["No. It's a plan in its own right."],
      },
      {
        question: "Do the people I invite need Premium?",
        answer: [
          "No. They can join and add recordings on Videflo Free. Their recordings count against your storage.",
        ],
      },
      {
        question:
          "Can I get a second free Collaborative Tape if I delete mine?",
        answer: [
          "No. Each account gets one, once. You can recover the same one from Recently Deleted within 30 days.",
        ],
      },
      {
        question: "Will Videflo delete the videos on my phone if Premium ends?",
        answer: ["No. Never."],
      },
      {
        question: "What if none of my Collaborative Tapes fits in 1 GB?",
        answer: [
          "None is kept. Download or export what you want before the deadline.",
        ],
      },
      {
        question: "Does Recently Deleted count toward my 1 GB?",
        answer: ["No."],
      },
      {
        question:
          "Why does my recording say “Uploads to this Tape are paused”?",
        answer: [
          "The Tape's owner is out of storage, or is in the 30 days after their Premium ended. Your recording is safe on your phone.",
        ],
      },
      {
        question: "Is yearly billing a different plan?",
        answer: [
          "No. It's the same Premium at the same storage size, paid once a year instead of every month. If the store doesn't show a yearly option, it isn't available there yet.",
        ],
      },
      {
        question:
          "I have an older version of Videflo and it asks me to subscribe.",
        answer: ["Update Videflo to use Videflo Free."],
      },
    ],
    related: ["subscription-plans", "recently-deleted", "shared-tapes"],
  },

  {
    slug: "subscription-plans",
    title: "Premium, storage capacities, and what's included",
    description:
      "Videflo Premium: Videflo Cloud included, three storage sizes, monthly or yearly billing, and how billing works through the App Store or Google Play.",
    category: "subscription",
    keywords: [
      "price",
      "cost",
      "monthly",
      "yearly",
      "annual",
      "free trial",
      "billing",
      "pay",
      "upgrade",
      "paywall",
      "50 gb",
      "100 gb",
      "250 gb",
    ],
    overview: [
      "Videflo has a free plan and a paid one. **Videflo Free** gives you the camcorder, your library, exporting and one Collaborative Tape. **Premium** adds Videflo Cloud backup for your personal Tapes, with **50 GB** of storage included, and more Collaborative Tapes. See **Videflo Free and Premium**.",
      "With Premium, you choose how much Videflo Cloud you'd like: 50 GB, or 100 GB or 250 GB as an upgrade, and whether to pay monthly or, where it's offered, yearly. The storage and features are the same either way; only the billing period differs. Everything about the payment itself is handled by Apple on iPhone or Google Play on Android.",
    ],
    sections: [
      {
        id: "included",
        heading: "What's included",
        blocks: [
          {
            kind: "text",
            text: "Everything Videflo Free has, plus automatic backup of your personal Tapes to Videflo Cloud, so they survive a lost or replaced phone and play on your other devices, 50 GB of storage, and as many Collaborative Tapes as your storage holds.",
          },
          {
            kind: "text",
            text: "Storage is part of Premium, because Videflo Cloud is where your Tapes are protected. The base plan includes 50 GB; if you fill it, a larger capacity is a tap away in **Get More Storage**.",
          },
        ],
      },
      {
        id: "capacities",
        heading: "The three storage capacities",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "50 GB",
                description:
                  "Included with Premium. Plenty for most families' everyday Tapes at Standard quality.",
              },
              {
                term: "100 GB",
                description:
                  "The same Videflo, with twice the room. An upgrade to your existing subscription, not a second one.",
              },
              {
                term: "250 GB",
                description:
                  "The largest capacity Videflo sells today. For 4K Tapes, big Shared Tapes, or years of memories.",
              },
            ],
          },
          {
            kind: "text",
            text: "Move up in **Get More Storage**, or in **Settings → Videflo Cloud → Manage Storage → Storage Options**. Moving up takes effect straight away, and the store credits what's left of your current plan. **Change Plan**, in **Settings → Videflo Plan**, switches between monthly and yearly billing or moves you to a smaller plan; those changes start at your next renewal, and until then you keep the room you paid for.",
          },
          {
            kind: "note",
            title: "Prices are always shown before you buy",
            text: [
              "In the United States the 50 GB plan is $9.99 a month. The App Store or Google Play shows every price, monthly and yearly, in your own currency before you buy, and the store sets the local price, so it varies by country.",
              "Videflo never shows an estimated or placeholder price. If the subscription can't be loaded from the App Store, it tells you so rather than guessing.",
            ],
          },
        ],
      },
      {
        id: "billing",
        heading: "How billing works",
        blocks: [
          {
            kind: "list",
            items: [
              "**Apple or Google takes the payment**, using whatever payment method your Apple Account or Google Account uses. We never see your card details.",
              "**It renews automatically** every month, or every year on yearly billing, until you cancel, which you do in your Apple Account or in Google Play rather than in Videflo.",
              "**Receipts come from Apple**, by email and in your Apple Account purchase history.",
              "**Changing capacity is a change, not a second subscription**, so you can never end up paying for two.",
            ],
          },
        ],
      },
      {
        id: "storage-owner",
        heading: "Who pays for a Shared Tape",
        blocks: [
          {
            kind: "text",
            text: "The owner. Every recording in a Tape counts against the allowance of the person who created it, including recordings other members add. That's true whether the members use Free or Premium. Recordings you add to somebody else's Tape don't use your allowance at all.",
          },
        ],
      },
    ],
    tips: [
      "Standard quality goes a long way: a 4K Tape uses roughly four times the room of a 1080p one, on the phone and in Videflo Cloud.",
      "Cancelling doesn't take effect immediately. You keep access until the end of the period you've already paid for.",
      "The subscription belongs to your Apple Account, so it comes with you to a new phone. So do your Tapes, from Videflo Cloud, when you sign in.",
    ],
    faqs: [
      {
        question: "Is there a free trial?",
        answer: [
          "Videflo doesn't offer a free trial today. If that ever changes, the subscription screen will show it clearly before you commit to anything.",
        ],
      },
      {
        question: "Is there a yearly plan?",
        answer: [
          "Yes, where it's offered. Premium can be billed yearly at every storage size, with the same storage and features as monthly. If the store doesn't show a yearly option, it isn't available there yet.",
        ],
      },
      {
        question: "What happens to my Tapes if my subscription ends?",
        answer: [
          "Your account moves to Videflo Free, and nothing on your phone is touched. You keep one Collaborative Tape. Your other Tapes in Videflo Cloud stay available for 30 days. After that they're no longer available from Videflo Cloud. See **Videflo Free and Premium**.",
        ],
      },
      {
        question: "Can I buy Videflo outright instead of subscribing?",
        answer: [
          "There's no one-off purchase option today. Videflo Free costs nothing, and Premium is a subscription.",
        ],
      },
      {
        question: "Is there a family plan?",
        answer: [
          "Videflo's subscription isn't set up for Family Sharing today, so it applies to the account that bought it. Each person on a Collaborative Tape has their own account, and Videflo Free is enough to join; the Tape's storage comes out of the owner's allowance.",
        ],
      },
      {
        question: "Why is Premium a subscription?",
        answer: [
          "Videflo is made by a very small team and has no advertising, no data to sell, and nobody's attention to resell. The subscription pays for the app being built and kept working, and for the storage that keeps your memories safe.",
        ],
      },
    ],
    related: ["free-and-premium", "manage-subscription", "restore-purchases"],
  },

  {
    slug: "manage-subscription",
    title: "Changing, cancelling, or refunding a subscription",
    description:
      "All of it happens in your Apple Account. Here's exactly where to look.",
    category: "subscription",
    keywords: [
      "cancel",
      "unsubscribe",
      "stop",
      "refund",
      "money back",
      "change plan",
      "switch",
      "renewal",
      "turn off",
      "downgrade",
    ],
    overview: [
      "Subscriptions are managed in your Apple Account, not inside Videflo. Apple takes the payment, so Apple holds the controls, including cancelling and refunds. On Android, the same controls are in the Google Play Store under **Payments & subscriptions**.",
      "Videflo's Settings screen has a **Manage Subscription** link, under **Videflo Plan**, that takes you straight there. Changing storage, or switching between monthly and yearly billing, is done inside Videflo, in **Get More Storage** and **Change Plan**.",
    ],
    sections: [
      {
        id: "where",
        heading: "Where to find it",
        blocks: [
          {
            kind: "steps",
            steps: [
              { title: "Open the **Settings** app on your iPhone." },
              { title: "Tap your name at the very top." },
              { title: "Tap **Subscriptions**." },
              {
                title: "Choose **Videflo** from the list.",
                detail: "From here you can cancel, or see when it next renews.",
              },
            ],
          },
          {
            kind: "text",
            text: "The shortcut inside the app is **Settings → Videflo Plan → Manage Subscription**, which opens the same page.",
          },
          {
            kind: "note",
            title: "Apple moves these things around",
            text: [
              "The exact wording changes between iOS versions. If what you see doesn't match, Apple Support publishes the current steps for managing subscriptions.",
            ],
          },
        ],
      },
      {
        id: "cancel",
        heading: "Cancelling",
        blocks: [
          {
            kind: "steps",
            steps: [
              {
                title:
                  "Go to **Settings → your name → Subscriptions → Videflo**.",
              },
              { title: "Tap **Cancel Subscription** and confirm." },
            ],
          },
          {
            kind: "list",
            items: [
              "Cancelling stops the **next** renewal. You keep Premium until the end of the period you've already paid for.",
              "When Premium ends, your account moves to Videflo Free. Your phone's copies are never touched.",
              "You keep one Collaborative Tape. Download or export the rest within 30 days, or subscribe again before the deadline to keep everything.",
            ],
          },
          {
            kind: "warning",
            title: "Deleting the app does not cancel a subscription",
            text: [
              "Removing Videflo from your phone leaves the subscription running and renewing. It has to be cancelled in your Apple Account.",
              "Neither does signing out or deleting your Videflo account. All three leave the subscription exactly where it was.",
            ],
          },
        ],
      },
      {
        id: "capacity",
        heading: "Changing storage capacity",
        blocks: [
          {
            kind: "text",
            text: "This one is inside Videflo: **Settings → Videflo Cloud → Manage Storage → Storage Options**. Pick the size you want and confirm with Apple.",
          },
          {
            kind: "list",
            items: [
              "**Moving up** takes effect straight away. The store credits what's left of your current plan.",
              "**Switching between monthly and yearly** at the same size is in **Change Plan**, and starts at your next renewal.",
              "**Moving down** takes effect at your next renewal. Until then you keep the allowance you've paid for, and Videflo shows the change as scheduled.",
              "If you'll be using more than the smaller capacity holds, Videflo keeps everything and gives you 30 days after the change to free space or move back up. Nothing is deleted on its own.",
            ],
          },
        ],
      },
      {
        id: "refunds",
        heading: "Refunds",
        blocks: [
          {
            kind: "text",
            text: "Apple bills for App Store purchases, so Apple handles refunds under its own policies. We aren't able to issue one ourselves, however much we might like to.",
          },
          {
            kind: "steps",
            steps: [
              {
                title:
                  "Go to **reportaproblem.apple.com** and sign in with your Apple Account.",
              },
              {
                title:
                  "Find the Videflo purchase and choose **Request a Refund**.",
              },
              {
                title:
                  "Pick a reason and submit it. Apple decides the outcome.",
              },
            ],
          },
          {
            kind: "text",
            text: "If something in Videflo is broken, please tell us as well as Apple. We can't refund you, but we can fix it, and we'd like to.",
          },
        ],
      },
    ],
    tips: [
      "Cancel a day or two before the renewal date rather than on it. Apple charges for the next period slightly in advance.",
      "Check when it renews in that same Subscriptions screen. It's shown right under the plan.",
      "If you're cancelling for good and want your memories outside Videflo, export the Tapes you care about to Photos first. You'll still be able to open Videflo after Premium ends, but Tapes in Videflo Cloud that you don't keep are only available for 30 days.",
    ],
    pitfalls: [
      {
        mistake: "Deleting the app and assuming the billing stopped.",
        fix: "It doesn't. Cancel in **Settings → your name → Subscriptions**.",
      },
      {
        mistake: "Looking for a cancel button inside Videflo.",
        fix: "There isn't one, because an app can't cancel an Apple subscription. **Manage Subscription** in Videflo's Settings takes you to the right place.",
      },
    ],
    troubleshooting: [
      {
        problem: "Videflo isn't listed under Subscriptions.",
        solutions: [
          "Check you're signed in with the Apple Account that bought it. A family member's account is a common surprise.",
          "If the subscription has already expired it may no longer be listed as active. Look under **Expired** on the same screen.",
        ],
      },
      {
        problem: "I cancelled but I still have access.",
        solutions: [
          "That's correct. Access runs to the end of the period you've paid for, then stops.",
        ],
      },
      {
        problem:
          "I chose a smaller capacity but Videflo still shows the bigger one.",
        solutions: [
          "That's expected. Apple keeps the larger capacity in force until the renewal date, and Videflo shows the smaller one as scheduled.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will I lose my Tapes if I cancel?",
        answer: [
          "Not the ones on your phone. In Videflo Cloud you keep one Collaborative Tape; the others stay available for 30 days after Premium ends, and then they're no longer available from Videflo Cloud. Subscribe again before the deadline to keep everything.",
        ],
      },
      {
        question: "Can you cancel it for me?",
        answer: [
          "We're not able to. Only Apple can change an App Store subscription, and only from the account that holds it. The steps above take about thirty seconds.",
        ],
      },
      {
        question: "I was charged after cancelling.",
        answer: [
          "Check the date the cancellation took effect in your Apple Account. If a charge landed after that, it's Apple that took it, and reportaproblem.apple.com is the place to raise it.",
        ],
      },
    ],
    related: [
      "subscription-plans",
      "restore-purchases",
      "troubleshooting-subscription",
    ],
  },

  {
    slug: "restore-purchases",
    title: "Restoring a purchase",
    description:
      "Getting your subscription back after reinstalling or setting up a new phone.",
    category: "subscription",
    keywords: [
      "restore",
      "reinstall",
      "new phone",
      "already paid",
      "not recognised",
      "purchases",
      "paywall again",
    ],
    overview: [
      "Your subscription belongs to your Apple Account rather than to the app, so it can always be brought back. Reinstall Videflo, sign in, tap **Restore Purchases** on the subscription screen, and you're in.",
    ],
    sections: [
      {
        id: "how",
        heading: "Restoring",
        blocks: [
          {
            kind: "steps",
            steps: [
              {
                title:
                  "Make sure the phone is signed in to the Apple Account you bought the subscription with.",
                detail:
                  "Check in the **Settings** app. Your name is at the very top.",
              },
              {
                title: "Open Videflo and sign in with Apple.",
              },
              {
                title: "On the subscription screen, tap **Restore Purchases**.",
                detail:
                  "It's on that screen, where you need it. Once you're past it there's nothing to restore.",
              },
              {
                title:
                  "Confirm with Face ID, Touch ID, or your password if Apple asks.",
              },
              {
                title: "Access comes back straight away.",
              },
            ],
          },
        ],
      },
      {
        id: "when",
        heading: "When you'd need it",
        blocks: [
          {
            kind: "list",
            items: [
              "You deleted and reinstalled Videflo.",
              "You set up a new phone.",
              "You signed out of the App Store and back in.",
              "You're being shown the subscription screen even though you're sure you've paid.",
            ],
          },
        ],
      },
      {
        id: "what-it-does",
        heading: "What restoring does, and what brings your Tapes back",
        blocks: [
          {
            kind: "note",
            title: "Two things, two routes",
            text: [
              "**Restore Purchases** brings back access, meaning the subscription. It checks with Apple and re-applies your Videflo Cloud capacity.",
              "**Signing in** brings back your Tapes, from Videflo Cloud, as soon as you're in the same Videflo account. They appear marked **In Videflo Cloud** and play by streaming; **Download to This iPhone** puts the files back. See **Moving to a new phone**.",
            ],
          },
        ],
      },
    ],
    tips: [
      "You don't need to restore on a phone that's already working. It's only for a fresh install or a new device.",
      "A cancelled password prompt looks exactly like a failure. Try once more and let it complete.",
      "Restoring needs a network connection, since it checks with the App Store.",
    ],
    troubleshooting: [
      {
        problem: "Restore Purchases finds nothing.",
        solutions: [
          "Check which Apple Account you're signed in with. The subscription follows the account that bought it.",
          "Check the subscription is still active in **Settings → your name → Subscriptions**. An expired one has nothing to restore.",
          "Make sure you're online, then try once more.",
          "If it was bought by a family member on their own account, it can't be restored to yours.",
        ],
      },
      {
        problem: "It says it can't reach the App Store.",
        solutions: [
          "Check your connection, then try again.",
          "Occasionally the App Store itself is having a moment, and Apple's System Status page will say so.",
        ],
      },
      {
        problem: "The subscription screen keeps reappearing.",
        solutions: [
          "Restore once and let it finish rather than tapping repeatedly.",
          "Close Videflo completely and reopen it.",
          "Confirm the subscription is genuinely active in your Apple Account.",
          "If it's active and restoring still doesn't work, email us with your phone model and iOS version.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will restoring charge me again?",
        answer: [
          "No. Restoring only re-checks a purchase you've already made. It never starts a new one.",
        ],
      },
      {
        question: "How many devices can I restore onto?",
        answer: [
          "Any phone signed in to the Apple Account that holds the subscription. Sign in to Videflo with the same account and your Tapes come with you too.",
        ],
      },
      {
        question: "Do I need to restore every time I open the app?",
        answer: [
          "No. Videflo checks with the App Store on its own, including offline, and works normally without a connection. Restoring is only for a fresh install or a new device.",
        ],
      },
    ],
    related: [
      "manage-subscription",
      "backups-and-new-iphone",
      "troubleshooting-subscription",
    ],
  },
] as const;
