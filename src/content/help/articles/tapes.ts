import type { HelpArticle } from "../types";

export const tapeArticles: readonly HelpArticle[] = [
  {
    slug: "managing-your-tapes",
    title: "Renaming, deleting, and tidying your Tapes",
    description:
      "The Tape menu, what each action does, and how to get a deleted Tape back.",
    category: "tapes",
    keywords: [
      "rename",
      "delete tape",
      "remove",
      "library",
      "grid",
      "list view",
      "organise",
      "tidy",
      "menu",
      "pin",
    ],
    overview: [
      "Everything you can do to a Tape lives in one menu. Press and hold a Tape, on Home, in the Tapes tab, or inside a Collection, and it appears.",
      "One of those actions deletes the Tape everywhere. You can still recover it from **Recently Deleted** for 30 days. It's marked clearly here, and the app asks you to confirm it.",
    ],
    sections: [
      {
        id: "menu",
        heading: "What's in the menu",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Pin Tape / Unpin Tape",
                description:
                  "Makes this the Tape Videflo records into by default, so Camera and Home stop asking which one. It changes nothing else about the Tape.",
              },
              {
                term: "Continue Recording",
                description:
                  "Opens the camera to add more to this Tape. On a Tape with nothing in it yet, it reads **Record First Memory**.",
              },
              {
                term: "Manage Recordings",
                description:
                  "Opens the list of individual recordings inside the Tape, where you can play, rename, export or delete them one at a time.",
              },
              {
                term: "Invite to Tape / Manage Invites / Manage Shared Tape",
                description:
                  "The same row, named for where the Tape is: personal, invitations out, or shared. It opens the people screen. See **Shared Tapes**.",
              },
              {
                term: "Add to Collection / Move to Collection / Remove from Collection",
                description:
                  "Puts the Tape in a Collection, or takes it out. A Tape can be in one Collection at a time, so moving it takes it out of the previous one.",
              },
              {
                term: "Rename",
                description: "Changes the Tape's name. Nothing else changes.",
              },
              {
                term: "Cover Photo",
                description:
                  "Take a photo, choose one from your library, or remove the cover and go back to the automatic one.",
              },
              {
                term: "Remove from This iPhone / Download to This iPhone",
                description:
                  "Frees the space a fully protected Tape uses on your phone, or brings the files back. See **Videflo Cloud: how backup works**.",
              },
              {
                term: "Delete Tape",
                description:
                  "Removes the Tape and all its video from your phone and Videflo Cloud. It waits in **Recently Deleted** for 30 days in case you change your mind. On a Tape somebody shared with you, this row is **Leave Tape** instead.",
              },
            ],
          },
        ],
      },
      {
        id: "rename",
        heading: "Renaming a Tape",
        blocks: [
          {
            kind: "steps",
            steps: [
              { title: "Press and hold the Tape, then choose **Rename**." },
              { title: "Type the new name." },
              { title: "Tap **Save**." },
            ],
          },
          {
            kind: "text",
            text: "Rename as often as you like. It only changes the label. The recordings, the order, the quality and the cover are all untouched, and the new name reaches Videflo Cloud and every member of a Shared Tape. You can also rename from the three-dot menu while watching a Tape.",
          },
        ],
      },
      {
        id: "delete",
        heading: "Deleting a Tape",
        blocks: [
          {
            kind: "warning",
            title: "You have 30 days to change your mind",
            text: [
              "Deleting a Tape removes every recording inside it from your phone **and** from Videflo Cloud, in one step. On a Collaborative Tape it disappears for every member, including recordings they added.",
              "It waits in **Settings → Recently Deleted** for 30 days, where you can recover it with Videflo 1.0.2 for iPhone or 1.0.1 for Android, or later. After that, or after **Delete Now**, it's gone for good.",
              "If there's any chance you'll want it, export it first. That leaves a copy in your Photos library that survives the deletion.",
            ],
          },
          {
            kind: "steps",
            steps: [
              { title: "Press and hold the Tape and choose **Delete Tape**." },
              {
                title:
                  "Read the confirmation, which names the Tape you're about to remove.",
              },
              {
                title: "Tap **Delete** to confirm, or **Cancel** to back out.",
              },
            ],
          },
          {
            kind: "note",
            title: "Videflo needs to reach Videflo Cloud to delete",
            text: [
              "Because deletion removes the cloud copy too, a Tape that has ever been backed up can't be deleted while you're offline or signed out. Videflo refuses rather than leaving a copy you can't see. Try again once you're connected.",
            ],
          },
        ],
      },
      {
        id: "views",
        heading: "Grid or list",
        blocks: [
          {
            kind: "text",
            text: "The button in the Tapes header switches between a picture grid and a tighter list. It shows the layout you'd get, not the one you're in, and Videflo remembers your choice.",
          },
          {
            kind: "text",
            text: "The Tapes tab and the Collections tab remember separately, so you can keep dense rows for a long library while your Collections stay visual.",
          },
        ],
      },
    ],
    tips: [
      "Tapes are listed with whatever you filmed into most recently at the top, so the Tape you're actively growing is always easy to find.",
      "Short of space on the phone? Don't delete. Use **Remove from This iPhone** on a Tape that's already backed up. It stays in your library and plays by streaming.",
      "Renaming a Tape doesn't rename anything you've already exported to Photos.",
    ],
    pitfalls: [
      {
        mistake:
          "Deleting a Tape to free up space, when removing it from the phone would have done.",
        fix: "**Remove from This iPhone** frees the same space and keeps the Tape safe in Videflo Cloud. Delete is for memories you genuinely don't want.",
      },
      {
        mistake: "Looking for a deleted Tape in the Photos app.",
        fix: "Videflo has its own **Recently Deleted**, in Videflo's Settings. The Photos app's one only holds things that were in your photo library.",
      },
    ],
    troubleshooting: [
      {
        problem: "The menu doesn't appear when I tap a Tape.",
        solutions: [
          "Press and *hold* rather than tapping. A tap opens the Tape for watching.",
        ],
      },
      {
        problem: "Delete Tape is greyed out or says it can't delete right now.",
        solutions: [
          "Check you're online and signed in. A Tape that has a copy in Videflo Cloud can only be deleted while Videflo can reach it.",
          "Wait for any upload of that Tape to finish, then try again.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I undo deleting a Tape?",
        answer: [
          "Yes, for 30 days. Open **Settings → Recently Deleted** and tap **Recover** (Videflo 1.0.2 for iPhone or 1.0.1 for Android, or later). After 30 days, or after **Delete Now**, it can't be undone.",
        ],
      },
      {
        question: "Can I merge two Tapes together?",
        answer: [
          "No. Tapes can't be combined, and recordings can't be moved between them.",
          "The exception is a recovered recording, which can be attached to an existing Tape when you rescue it.",
        ],
      },
      {
        question: "Can I sort my Tapes alphabetically?",
        answer: [
          "Not today. The library is ordered by recent activity. Search is the quickest way to find a specific one, the filters narrow it to Shared or cloud-only Tapes, and Collections are the way to group them.",
        ],
      },
    ],
    related: [
      "recently-deleted",
      "manage-recordings",
      "collections",
      "videflo-cloud",
    ],
  },

  {
    slug: "manage-recordings",
    title: "Managing the recordings inside a Tape",
    description:
      "Play, rename, export, or delete the individual pieces a Tape is made of.",
    category: "tapes",
    keywords: [
      "segments",
      "clips",
      "delete recording",
      "delete last",
      "individual",
      "parts",
      "list",
      "rename recording",
    ],
    overview: [
      "Almost everywhere in Videflo, a Tape is treated as one whole thing. **Manage Recordings** is the one screen that opens it up and shows the individual recordings inside.",
      "It's where you'd go to remove a recording you didn't mean to keep, save one recording on its own to Photos, or give a recording a name so you can find it later.",
    ],
    sections: [
      {
        id: "opening",
        heading: "Opening the list",
        blocks: [
          {
            kind: "steps",
            steps: [
              {
                title:
                  "Press and hold a Tape and choose **Manage Recordings**.",
                detail:
                  "You can also reach it from the three-dot menu while watching a Tape.",
              },
              {
                title: "Each recording appears in the order it was filmed.",
                detail:
                  "Numbered, with its length, who filmed it on a Shared Tape, and its own row of actions.",
              },
            ],
          },
        ],
      },
      {
        id: "actions",
        heading: "What you can do to a recording",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "Play",
                description:
                  "Watches that one recording on its own, without the rest of the Tape.",
              },
              {
                term: "Rename Recording",
                description:
                  "Gives it a name of your own. Leave the box empty to go back to the plain default, like “Recording 3”. Names reach Videflo Cloud, so they're there on a new phone too.",
              },
              {
                term: "Export to Photos",
                description:
                  "Saves that single recording into your photo library, as filmed.",
              },
              {
                term: "Delete",
                description:
                  "Removes that recording from the Tape on every device, and from Videflo Cloud. The Tape's owner can recover it from **Recently Deleted** for 30 days.",
              },
            ],
          },
          {
            kind: "note",
            title: "Deleting one recording, and Videflo Cloud",
            text: [
              "Deleting a recording removes it from the Tape everywhere: this phone, your other phones, and Videflo Cloud. It stops counting toward your storage straight away.",
              "On a **Collaborative** Tape, the owner can delete any recording, and you can delete the ones you added. Either way it goes to the owner's **Recently Deleted** for 30 days, not yours. Renaming stays with the person who filmed it.",
            ],
          },
        ],
      },
      {
        id: "deleting",
        heading: "Deleting one recording",
        blocks: [
          {
            kind: "steps",
            steps: [
              {
                title: "Find the recording in the list and choose **Delete**.",
              },
              {
                title: "Confirm.",
                detail:
                  "Videflo asks once. If you change your mind, it's in **Recently Deleted** for 30 days.",
              },
              {
                title: "The Tape closes the gap by itself.",
                detail:
                  "The remaining recordings still play as one continuous piece. There's nothing to fix afterwards.",
              },
            ],
          },
          {
            kind: "note",
            title: "Deleting the last one left deletes the Tape",
            text: [
              "If a Tape has only one recording in it and you delete that recording, there's no Tape left to keep. Videflo says so plainly and asks you to confirm **Delete Entire Tape** rather than doing it quietly.",
            ],
          },
          {
            kind: "text",
            text: "To remove only the most recent recording (the classic “that last bit was pointless”), open this list, scroll to the bottom, and delete the final entry. Everything before it is untouched.",
          },
        ],
      },
    ],
    tips: [
      "Play a recording before deleting it. Row four of a long list is rarely what you remember it being.",
      "Naming recordings is optional and most people never do it. But on a Tape that's grown over a year, “Christmas morning” beats “Recording 11”.",
      "Want a recording without the slow start? Videflo doesn't trim, but you can export it to Photos and trim the copy there. The original in the Tape stays whole.",
    ],
    pitfalls: [
      {
        mistake:
          "Deleting several recordings to free up space without checking what they were.",
        fix: "Play each one first. Deleted footage can be recovered for 30 days, then it's gone for good. If space is the problem, **Remove from This iPhone** on the whole Tape frees far more without deleting anything.",
      },
      {
        mistake:
          "Expecting to be able to drag recordings into a different order.",
        fix: "A Tape keeps the order things happened in, on purpose. If a recording is in the wrong Tape, there's no way to move it. The order and the membership are both fixed at recording time.",
      },
    ],
    troubleshooting: [
      {
        problem: "A recording shows as unavailable or won't play.",
        solutions: [
          "Its file isn't on this phone and Videflo Cloud doesn't have a finished copy either, usually because storage ran out mid-save, or an upload never completed before the phone was replaced.",
          "The rest of the Tape still plays. Deleting the broken entry tidies the list.",
        ],
      },
      {
        problem: "The Tape's total length looks wrong after deleting.",
        solutions: [
          "That's expected. The total is the sum of what's left. Reopen the Tape and it will be recalculated.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I move a recording to a different Tape?",
        answer: [
          "No. Recordings belong to the Tape they were filmed into.",
          "The one exception is a recording rescued by the recovery card, which can be attached to any existing Tape at that moment.",
        ],
      },
      {
        question: "Does deleting a recording free up space straight away?",
        answer: [
          "Yes. On your phone the video file is removed at that point, and in Videflo Cloud the recording stops counting toward your storage straight away. If you recover it, it counts again.",
        ],
      },
      {
        question: "Can I hide or trim a recording instead of deleting it?",
        answer: [
          "No. A Tape plays everything it contains exactly as it was recorded. Videflo has no trimming or editing. The only way to leave something out is to delete it.",
        ],
      },
    ],
    related: [
      "managing-your-tapes",
      "recently-deleted",
      "export-a-single-recording",
      "storage-space",
    ],
  },

  {
    slug: "cover-photos",
    title: "Choosing a cover photo",
    description:
      "Give a Tape or a Collection a picture of your own instead of the automatic one.",
    category: "tapes",
    keywords: [
      "thumbnail",
      "image",
      "cover",
      "picture",
      "photo library",
      "change cover",
      "remove cover",
    ],
    overview: [
      "By default, a Tape shows a frame from its own footage. That's usually fine, but sometimes there's a photograph that captures the day far better, and you can use that instead.",
      "It works the same way for Collections, and it changes nothing about the video.",
    ],
    sections: [
      {
        id: "choose",
        heading: "Setting a cover photo",
        blocks: [
          {
            kind: "steps",
            steps: [
              {
                title: "Press and hold the Tape or Collection.",
              },
              {
                title: "Choose **Take Photo** or **Choose from Library**.",
                detail:
                  "You can also add a cover under **Optional Setup** when you create a Tape.",
              },
              {
                title: "Pick a picture in the Photos picker that appears.",
                detail:
                  "This is Apple's own picker. Videflo is handed only the image you tap and never sees the rest of your library, which is why it doesn't ask for photo access.",
              },
              {
                title: "The cover updates everywhere that Tape appears.",
                detail:
                  "A Tape's cover is backed up with it, so it's there on a new phone and on every member's copy of a Shared Tape.",
              },
            ],
          },
        ],
      },
      {
        id: "remove",
        heading: "Going back to the automatic cover",
        blocks: [
          {
            kind: "text",
            text: "Press and hold again and choose **Remove Cover**. The Tape goes back to using a frame from its own footage, and the copy Videflo made is deleted.",
          },
          {
            kind: "text",
            text: "Your original photograph in the Photos app is never touched. Videflo only ever reads it, and only once.",
          },
        ],
      },
      {
        id: "collections",
        heading: "How Collection covers work",
        blocks: [
          {
            kind: "text",
            text: "A Collection without a cover of its own borrows one from the first Tape inside it, including that Tape's custom cover if it has one. So setting a good cover on a Tape often sorts out the Collection at the same time.",
          },
        ],
      },
    ],
    tips: [
      "Covers are shown as a wide rectangle, so a photograph with the subject in the middle works best. Very tall or very wide pictures are cropped to the centre.",
      "Videflo stores a resized copy, usually well under a hundred kilobytes, rather than the full-resolution original, so covers cost almost nothing in storage.",
      "Deleting the photograph from your Photos app later won't affect the cover, because Videflo has its own copy.",
    ],
    pitfalls: [
      {
        mistake:
          "Choosing a wide panorama and wondering why only the middle shows.",
        fix: "Covers keep the picture's proportions and crop to fill the space. Pick something where the important part is near the centre.",
      },
    ],
    troubleshooting: [
      {
        problem: "The picker opens but nothing happens when I pick a photo.",
        solutions: [
          "Very large photographs take a second to bring in. Give it a moment before tapping again.",
          "If it fails, Videflo shows a message and leaves the existing cover alone. Try a different picture.",
        ],
      },
      {
        problem: "Take Photo says camera access is off.",
        solutions: [
          "Turn on **Settings → Videflo → Camera**, or choose a picture from your library instead.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a cover photo change the video?",
        answer: [
          "Not at all. It's the picture on the card, nothing more. Playback and exports are completely unaffected.",
        ],
      },
      {
        question: "Can I use a frame from the Tape itself as the cover?",
        answer: [
          "That's what the automatic cover already is. There's no way to choose a specific frame today.",
        ],
      },
      {
        question: "Who can change the cover of a Shared Tape?",
        answer: ["The Tape's owner. Members see the cover the owner chose."],
      },
    ],
    related: ["managing-your-tapes", "collections", "privacy-and-security"],
  },

  {
    slug: "searching-your-library",
    title: "Searching your library",
    description: "Finding a Tape or a Collection by name once you have plenty.",
    category: "tapes",
    keywords: ["find", "search", "filter", "magnifying glass", "look for"],
    overview: [
      "Once you've a few dozen Tapes, scrolling stops being the fastest way to find one. Both the Tapes tab and the Collections tab have a search that filters as you type, and the Tapes tab has filters for where a Tape lives.",
    ],
    sections: [
      {
        id: "how",
        heading: "Searching",
        blocks: [
          {
            kind: "steps",
            steps: [
              { title: "Go to the **Tapes** or **Collections** tab." },
              {
                title: "Tap the magnifying glass in the header.",
                detail: "The title makes way for a search field.",
              },
              {
                title: "Start typing.",
                detail:
                  "Results narrow with every letter. There's no button to press.",
              },
              {
                title: "Tap the **✕** to clear, or **Cancel** to close search.",
              },
            ],
          },
        ],
      },
      {
        id: "filters",
        heading: "Filtering by where a Tape lives",
        blocks: [
          {
            kind: "definitions",
            items: [
              {
                term: "All",
                description: "Every Tape, yours and shared with you.",
              },
              {
                term: "On iPhone",
                description:
                  "Tapes whose files are on this phone, so they play without a connection.",
              },
              {
                term: "Cloud",
                description:
                  "Tapes stored only in Videflo Cloud, either removed from this phone or not yet downloaded on a new one.",
              },
              {
                term: "Shared",
                description:
                  "Tapes with more than one person on them, whether you own them or joined them.",
              },
            ],
          },
        ],
      },
      {
        id: "what",
        heading: "What search looks at",
        blocks: [
          {
            kind: "text",
            text: "Names. Search matches the names you've given your Tapes and Collections, which is the strongest argument for naming them descriptively when you create them.",
          },
          {
            kind: "text",
            text: "Videflo can't search inside the video. It doesn't listen to your recordings or analyse what's in the picture, and that's very much by design.",
          },
        ],
      },
    ],
    tips: [
      "Search matches anywhere in a name, so typing “birth” finds “Emma's Birthday”.",
      "Include the year in the name of anything annual. “Christmas 2026” is far easier to find in five years than “Christmas”.",
      "Nothing found? Check whether you're searching the Tapes tab when the thing you want is a Collection.",
    ],
    faqs: [
      {
        question: "Can I search by date?",
        answer: [
          "Not directly. Tapes are listed with the most recently filmed at the top, so recent things are always near the front, and putting a date in the name makes it searchable.",
        ],
      },
      {
        question: "Can I search for words spoken in a recording?",
        answer: [
          "No. Videflo never analyses or transcribes your footage. Searching covers the names you've written.",
        ],
      },
    ],
    related: ["managing-your-tapes", "collections", "finding-your-way-around"],
  },
  {
    slug: "recently-deleted",
    title: "Recently Deleted: getting back a Tape or recording you deleted",
    description:
      "Deleted Tapes and recordings wait 30 days before they're gone for good. Here's how to bring one back.",
    category: "tapes",
    keywords: [
      "undo",
      "undelete",
      "recover",
      "restore deleted",
      "deleted by mistake",
      "bin",
      "trash",
      "delete now",
    ],
    overview: [
      "When you delete a Tape or a recording, Videflo doesn't remove it for good straight away. It keeps it in **Settings → Recently Deleted** for 30 days, so you can change your mind.",
      "Each item has its own 30 days, counted from when it was deleted. After that it's deleted permanently.",
      "Recently Deleted is in Videflo 1.0.2 for iPhone and 1.0.1 for Android, or later. If you don't see it in Settings, update Videflo.",
    ],
    sections: [
      {
        id: "recover",
        heading: "Getting something back",
        blocks: [
          {
            kind: "steps",
            steps: [
              { title: "Open **Settings → Recently Deleted**." },
              {
                title: "Find the Tape or recording.",
                detail: "Each one shows how many days it has left.",
              },
              {
                title: "Tap **Recover**.",
                detail:
                  "It goes back where it was. A recovered recording returns to its Tape in its place.",
              },
            ],
          },
        ],
      },
      {
        id: "delete-now",
        heading: "Deleting something for good, now",
        blocks: [
          {
            kind: "text",
            text: "Tap **Delete Now** on an item to remove it permanently straight away instead of waiting 30 days. Videflo asks you to confirm, because this one can't be undone.",
          },
        ],
      },
      {
        id: "who",
        heading: "Who can recover",
        blocks: [
          {
            kind: "list",
            items: [
              "**Only the Tape's owner.** Recently Deleted shows the Tapes you own and the recordings from them.",
              "**On your Collaborative Tape**, if a member deletes a recording they added, it goes to your Recently Deleted, not theirs. Videflo tells them that when they delete it.",
              "**When you recover a Collaborative Tape**, it comes back for the people who had joined it.",
            ],
          },
        ],
      },
      {
        id: "on-this-phone",
        heading: "Items on this phone",
        blocks: [
          {
            kind: "text",
            text: "A recording that was never backed up to Videflo Cloud is kept only on the phone where you deleted it. Recently Deleted marks it **On This iPhone** (on Android, **On this phone**). It isn't uploaded while it waits.",
          },
          {
            kind: "warning",
            title: "It may go sooner",
            text: [
              "If that phone gets low on storage, Videflo may remove these recordings before their 30 days are up, oldest first. If one matters, recover it now.",
            ],
          },
        ],
      },
      {
        id: "storage",
        heading: "Storage",
        blocks: [
          {
            kind: "text",
            text: "Deleted items stop counting toward your Videflo Cloud storage straight away. Recovering one counts it again, so it can only come back if it fits your plan's storage. If it doesn't, make room first, then recover it. If it doesn't fit, you can still **Save a Copy** to Photos while it waits.",
          },
          {
            kind: "text",
            text: "Recovering something doesn't change its 30 days, or any deadline after Premium ends. On Videflo Free, once that deadline has passed, items from Tapes you didn't keep can no longer be recovered or saved.",
          },
        ],
      },
      {
        id: "not-kept",
        heading: "What isn't kept in Recently Deleted",
        blocks: [
          {
            kind: "list",
            items: [
              "**Deleting your account.** Everything goes straight away, including what's in Recently Deleted, in Videflo Cloud and on the phone where you delete the account.",
              "**Things we delete because you asked us to.** They're removed straight away.",
              "**Tapes you didn't keep after Premium ended.** If Videflo starts deleting them from Videflo Cloud after your deadline, they won't come here first. See **Videflo Free and Premium**.",
            ],
          },
        ],
      },
    ],
    tips: [
      "Delete Now is for things you're sure about. Otherwise, let the 30 days run.",
      "Recently Deleted isn't a place to store things. Recover what you want to keep.",
      "Videflo's Recently Deleted is separate from the Photos app's. Videos you exported to Photos are never affected by deleting a Tape in Videflo.",
    ],
    pitfalls: [
      {
        mistake:
          "Waiting until the last day to recover something marked On This iPhone.",
        fix: "Recover it now. It can go sooner if the phone runs low on space.",
      },
      {
        mistake: "Using Delete Now to free space in Videflo Cloud.",
        fix: "There's no need. Deleted items already stop counting toward Videflo Cloud. To free space on the phone, use **Remove from This iPhone** on a backed-up Tape.",
      },
    ],
    troubleshooting: [
      {
        problem: "I can't find a recording a member deleted.",
        solutions: [
          "Only the Tape's owner sees it. Ask the owner to recover it.",
        ],
      },
      {
        problem: "Recover didn't work.",
        solutions: [
          "Check you're online.",
          "If it's a Videflo Cloud item, it may not fit your plan's storage. Free some space, then try again, or use **Save a Copy**.",
        ],
      },
      {
        problem: "Something I deleted isn't there.",
        solutions: [
          "Check it's been less than 30 days.",
          "Recordings marked On This iPhone may have gone sooner because the phone was low on space, and they only appear on the phone where you deleted them.",
          "Make sure you have Videflo 1.0.2 for iPhone or 1.0.1 for Android, or later.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long do I have?",
        answer: [
          "30 days from when you deleted it. Each item counts its own 30 days.",
        ],
      },
      {
        question: "Does Recently Deleted use my storage?",
        answer: ["No. Deleted items stop counting straight away."],
      },
      {
        question: "Can a member recover a recording they deleted from my Tape?",
        answer: ["No. It's kept for you, the owner."],
      },
      {
        question: "Is it really gone after Delete Now?",
        answer: [
          "Yes. It's removed from Videflo Cloud and can't be brought back.",
        ],
      },
      {
        question: "What if I delete my account?",
        answer: ["Recently Deleted is cleared too. Nothing waits 30 days."],
      },
    ],
    related: ["managing-your-tapes", "manage-recordings", "free-and-premium"],
  },
] as const;
