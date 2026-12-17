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
      "get more storage",
      "downgrade",
      "lapse",
      "expired",
      "cancelled",
      "refund",
      "5 gb",
      "50 gb",
      "group tape",
      "guest",
      "yearly",
      "annual",
    ],
    overview: [
      "Videflo has two plans. **Videflo Free** costs nothing and includes **5 GB** of Videflo Cloud storage in total, shared by all your Tapes. **Premium** gives you **50 GB** in total, ten times the room.",
      "Everything else is the same on both plans: backup, Group Tapes and Share Links. Your phone's copies are yours on either plan. Nothing on your phone is ever removed because of your plan.",
    ],
    sections: [
      {
        id: "free",
        heading: "Videflo Free",
        blocks: [
          {
            kind: "list",
            items: [
              "**Record, continue and import** Tapes, and **watch and export** any of them to Photos.",
              "**Backup to Videflo Cloud**, up to **5 GB** in total across all your Tapes, personal and Group.",
              "**Group Tapes**, as many as you like. Invite family, and everyone can add to them.",
              "**Share Links**, so anyone can watch a Tape in a browser.",
              "**Join other people's Tapes** when they invite you, watch them, and add your own recordings.",
            ],
          },
          {
            kind: "warning",
            title: "When your 5 GB is full",
            text: [
              "New videos aren't backed up. They stay only on your phone, and could be lost with it. Free up space or get more storage to protect them.",
            ],
          },
        ],
      },
      {
        id: "free-collaborative-tape",
        heading: "Group Tapes on Free",
        blocks: [
          {
            kind: "list",
            items: [
              "Make as many Group Tapes as you like. Everything in them counts toward the owner's storage, including recordings members add and the cover photo.",
              "When the owner's Videflo Cloud is almost full, new videos can't be added to their Group Tapes for a while. Watching isn't affected.",
              "A deleted Group Tape can be recovered from **Recently Deleted** within 30 days.",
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
            text: "You don't need Premium to be a guest. With an invitation you can join, watch, and add recordings on Videflo Free.",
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
              "**50 GB** of Videflo Cloud storage in total, ten times the room of Videflo Free.",
              "**Keep backing up** long after 5 GB.",
              "**Everything in Free**: backup, Group Tapes and Share Links.",
            ],
          },
          {
            kind: "text",
            text: "Premium is a subscription, bought from Apple on iPhone or from Google Play on Android. It can be billed monthly or yearly; the storage is the same, and only the billing period differs. It renews automatically until you cancel, and you cancel in the store, not in Videflo. To get it, tap **Get More Storage** in Videflo.",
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
                title: "**Nothing is locked or deleted** because Premium ended.",
                detail:
                  "Every Tape on your phone and in Videflo Cloud stays, and you can keep recording, watching, sharing and exporting. There's no deadline and nothing to choose.",
              },
              {
                title: "**Your storage becomes 5 GB in total.**",
                detail:
                  "If your Tapes use more than that, new backups pause until you free up space or get more storage. Until then, new videos stay only on your phone.",
              },
            ],
          },
        ],
      },
      {
        id: "members",
        heading: "The people on your Tapes",
        blocks: [
          {
            kind: "text",
            text: "Members can keep watching your Group Tapes. If your Videflo Cloud is full, new videos can't be added to your Group Tapes until there's room again.",
          },
        ],
      },
      {
        id: "changing-your-mind",
        heading: "Changing your mind",
        blocks: [
          {
            kind: "text",
            text: "Tap **Get More Storage** at any time to go back to Premium and its 50 GB. Paused backups carry on once there's room.",
          },
        ],
      },
    ],
    tips: [
      "Use **Manage Storage** to see how big each Tape is.",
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
        question: "How many Group Tapes can I make on Free?",
        answer: [
          "As many as you like. They share your 5 GB in total with your other Tapes.",
        ],
      },
      {
        question: "Will Videflo delete the videos on my phone if Premium ends?",
        answer: ["No. Never."],
      },
      {
        question: "Will Videflo delete my cloud Tapes if Premium ends?",
        answer: [
          "No. Nothing is locked or deleted because Premium ended. If your Tapes use more than 5 GB, new backups pause until you free up space or get more storage.",
        ],
      },
      {
        question: "Does Recently Deleted count toward my 5 GB?",
        answer: ["Yes. Items there count until they're permanently deleted. Empty Recently Deleted to free the space straight away."],
      },
      {
        question:
          "Why does my recording say “Uploads to this Tape are paused”?",
        answer: [
          "The Tape's owner is out of storage. Your recording is safe on your phone.",
        ],
      },
      {
        question: "Is yearly billing a different plan?",
        answer: [
          "No. It's the same Premium with the same 50 GB, paid once a year instead of every month.",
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
    title: "Premium, storage, and what's included",
    description:
      "Videflo Premium: 50 GB of Videflo Cloud, monthly or yearly billing, and how billing works through the App Store or Google Play.",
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
      "get more storage",
      "paywall",
      "5 gb",
      "50 gb",
    ],
    overview: [
      "Videflo has a free plan and a paid one. **Videflo Free** includes **5 GB** of Videflo Cloud storage in total. **Premium** gives you **50 GB** in total, ten times the room. Everything else is the same on both plans: backup, Group Tapes and Share Links. See **Videflo Free and Premium**.",
      "Premium can be billed monthly or yearly. The storage is the same either way; only the billing period differs. Everything about the payment itself is handled by Apple on iPhone or Google Play on Android.",
    ],
    sections: [
      {
        id: "included",
        heading: "What's included",
        blocks: [
          {
            kind: "text",
            text: "Everything Videflo Free has, with 50 GB of Videflo Cloud storage in total instead of 5 GB, so your Tapes keep backing up long after 5 GB.",
          },
          {
            kind: "text",
            text: "To get it, tap **Get More Storage** in Videflo.",
          },
        ],
      },
      {
        id: "capacities",
        heading: "Monthly or yearly",
        blocks: [
          {
            kind: "text",
            text: "Premium is one size, 50 GB, billed monthly or yearly. **Change Plan**, in **Settings → Videflo Plan**, switches between monthly and yearly billing; the change starts at your next renewal.",
          },
          {
            kind: "note",
            title: "Prices are always shown before you buy",
            text: [
              "In the United States Premium is $5.99 a month or $49.99 a year. The App Store or Google Play shows the price in your own currency before you buy, and the store sets the local price, so it varies by country.",
              "Videflo never shows an estimated or placeholder price. If the subscription can't be loaded from the store, it tells you so rather than guessing.",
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
              "**Switching billing period is a change, not a second subscription**, so you can never end up paying for two.",
            ],
          },
        ],
      },
      {
        id: "storage-owner",
        heading: "Who pays for a Group Tape",
        blocks: [
          {
            kind: "text",
            text: "The owner. Every recording in a Tape counts against the storage of the person who created it, including recordings other members add. That's true whether the members use Free or Premium. Recordings you add to somebody else's Tape don't use your storage at all.",
          },
        ],
      },
    ],
    tips: [
      "Standard quality goes a long way: a 4K Tape uses roughly four times the room of a 1080p one, on the phone and in Videflo Cloud.",
      "Cancelling doesn't take effect immediately. You keep Premium until the end of the period you've already paid for.",
      "The subscription belongs to your Apple Account, so it comes with you to a new phone. So do your Tapes, from Videflo Cloud, when you sign in.",
    ],
    faqs: [
      {
        question: "Is there a free trial?",
        answer: [
          "Videflo doesn't offer a free trial today. Videflo Free is a plan in its own right, with 5 GB of Videflo Cloud storage in total.",
        ],
      },
      {
        question: "Is there a yearly plan?",
        answer: [
          "Yes. Premium can be billed yearly, with the same 50 GB as monthly.",
        ],
      },
      {
        question: "Are there bigger storage options?",
        answer: [
          "Not today. Premium is 50 GB of Videflo Cloud storage in total.",
        ],
      },
      {
        question: "What happens to my Tapes if my subscription ends?",
        answer: [
          "Your account moves to Videflo Free. Nothing is locked or deleted because Premium ended. If your Tapes use more than 5 GB, new backups pause until you free up space or get more storage. See **Videflo Free and Premium**.",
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
          "Videflo's subscription isn't set up for Family Sharing today, so it applies to the account that bought it. Each person on a Group Tape has their own account, and Videflo Free is enough to join; the Tape's storage comes out of the owner's allowance.",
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
      "Videflo's Settings screen has a **Manage Subscription** link, under **Videflo Plan**, that takes you straight there. Getting Premium is done inside Videflo, in **Get More Storage**, and switching between monthly and yearly billing is in **Change Plan**.",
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
              "Nothing is locked or deleted because Premium ended. If your Tapes use more than 5 GB, new backups pause until you free up space or get more storage.",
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
        heading: "Getting Premium, or changing billing",
        blocks: [
          {
            kind: "text",
            text: "These are inside Videflo. On Videflo Free, tap **Get More Storage** to get Premium's 50 GB and confirm with Apple.",
          },
          {
            kind: "list",
            items: [
              "**Switching between monthly and yearly** is in **Change Plan**, under **Settings → Videflo Plan**, and starts at your next renewal.",
              "Until then you keep the plan you've paid for, and Videflo shows the change as scheduled.",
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
      "If you're cancelling for good and want your memories outside Videflo, export the Tapes you care about to Photos first. You'll still be able to open Videflo after Premium ends, and nothing is deleted because it ended.",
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
          "I switched between monthly and yearly but Videflo still shows the old billing.",
        solutions: [
          "That's expected. The change starts at your renewal date, and until then Videflo shows it as scheduled.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will I lose my Tapes if I cancel?",
        answer: [
          "No. Your account moves to Videflo Free, and nothing on your phone or in Videflo Cloud is locked or deleted because Premium ended. If your Tapes use more than 5 GB in total, new backups pause until you free up space or get more storage.",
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
              "**Restore Purchases** brings back access, meaning the subscription. It checks with Apple and re-applies your Premium storage.",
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
