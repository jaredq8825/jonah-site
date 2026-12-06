/**
 * Jonah's page data
 * =================
 * This is the only file you need to edit when something new happens.
 *
 * How to use it:
 *  1. Open this file in any text editor (or in GitHub, click the pencil icon).
 *  2. Copy one of the commented examples below.
 *  3. Paste it inside the matching list, between the [ and ].
 *  4. Replace the example text with the real details.
 *  5. Save the file. After you upload the change to GitHub, the website
 *     will update on its own.
 *
 * Rules of thumb:
 *  - Keep a comma between items, but do not put a comma after the last item.
 *  - Dates usually use YYYY-MM-DD, like "2026-12-12". If you only know the month, you can use YYYY-MM, like "2026-07". The page will show "July 2026" and figure the age as of the 15th of that month.
 *  - Leave a list as [] until you have a real thing to add. The page will
 *    show a friendly empty message instead of making anything up.
 *  - For a photo, first put the image file in the photos folder, then add
 *    a line here that points to it, like "photos/first-swing.jpg".
 */

var JONAH = {
  name: "Jonah Rey Quick",
  firstName: "Jonah",
  // "Rey" means "king" in Spanish.
  middleName: "Rey",
  lastName: "Quick",
  // Born December 12, 2024. The page uses this to show his age and the
  // countdown to his next birthday.
  birthdate: "2024-12-12",
  parents: ["Jared", "Krystal"],
  tagline: "El Rey of the backyard",

  /**
   * Growth measurements
   * -------------------
   * heightIn = height in inches
   * weightLb = weight in pounds
   * notes is optional; you can leave it off or use "".
   *
   * Example (copy this into the list when you have a real measurement):
   *
   *   {
   *     date: "2024-12-12",
   *     heightIn: 20,
   *     weightLb: 7.5,
   *     notes: "Birth"
   *   }
   *
   * A month-only date like "2025-12" is fine when the exact day is unknown.
   */
  growth: [
    {
      date: "2025-12",
      heightIn: 29,
      weightLb: 19
    }
  ],

  /**
   * Photos
   * ------
   * Put the image file in the photos/ folder first (JPG, PNG, or WebP is fine).
   * Then add an entry like the example. The "src" path must start with photos/
   * and match the file name exactly, including capitalization.
   *
   * Example:
   *
   *   {
   *     src: "photos/second-birthday.jpg",
   *     caption: "Second birthday",
   *     date: "2026-12-12"
   *   }
   *
   * The page uses the date to show how old Jonah was in the picture.
   * A month-only date like "2026-07" is fine when the exact day is unknown.
   * objectPosition is optional. Use it only if a cropped thumbnail cuts off
   * something important, for example "center 40%" to keep more of the top.
   */
  photos: [
    {
      src: "photos/looking-up-at-the-flag.jpg",
      caption: "Looking up at the flag",
      date: "2026-07-31",
      objectPosition: "center 40%"
    },
    {
      src: "photos/club-up-at-sunset.jpg",
      caption: "Club up at sunset",
      date: "2026-07-19",
      objectPosition: "45% 65%"
    },
    {
      src: "photos/toy-clubs-and-shades.jpg",
      caption: "Toy clubs and shades",
      date: "2026-07-19",
      objectPosition: "center 35%"
    },
    {
      src: "photos/first-haircut.jpg",
      caption: "First haircut",
      date: "2026-07",
      objectPosition: "center 35%"
    },
    {
      src: "photos/first-birthday-candle.jpg",
      caption: "First birthday, candle on the plate",
      date: "2025-12-12",
      objectPosition: "center 75%"
    },
    {
      src: "photos/first-birthday-tambourine.jpg",
      caption: "First birthday celebration",
      date: "2025-12-12",
      objectPosition: "center 65%"
    },
    {
      src: "photos/flagstick-sunset.jpg",
      caption: "Holding the flag at sunset",
      date: "2025-08-19"
    }
  ],

  /**
   * Sports and life milestones
   * --------------------------
   * First steps, first ball kicked, first tee shot — anything worth remembering.
   * "detail" is optional.
   *
   * Example:
   *
   *   {
   *     date: "2025-08-20",
   *     title: "First steps",
   *     detail: "Took a few wobbly steps in the living room."
   *   }
   */
  milestones: [
    {
      date: "2025-12-12",
      title: "First birthday"
    },
    {
      date: "2026-07",
      title: "First haircut"
    }
  ],

  /**
   * Golf rounds
   * -----------
   * score is the total number of strokes for the round.
   * holes is usually 9 or 18.
   * notes is optional.
   *
   * Example:
   *
   *   {
   *     date: "2034-06-15",
   *     course: "Neighborhood course",
   *     holes: 9,
   *     score: 54,
   *     notes: "First time out"
   *   }
   */
  golf: []
};
