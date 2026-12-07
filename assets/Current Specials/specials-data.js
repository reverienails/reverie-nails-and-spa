// =====================================================
// CURRENT SPECIALS - EASY TO SWITCH WHICH SPECIAL SHOWS
// =====================================================
//
// This file controls the "Current Special" banner on the homepage.
//
// HOW TO CHANGE WHICH SPECIAL IS DISPLAYED:
// 1. Add or edit specials in the "specials" object below (each has a key like "basic").
// 2. Set "current" to the key of the special you want right now (e.g. "basic").
// 3. Each special must have a "folder" that matches its subfolder under assets/Current Specials/.
// 4. Copy that same wording into the plain HTML inside #specials-banner in index.html.
//    Google reads that HTML with JavaScript off. The script replaces it on load,
//    so guests do not see the special twice. If you change only this file, the
//    no-JavaScript text goes stale.
// 5. Save and hard refresh the page (Cmd + Shift + R on this Mac).
//
// Each special has an image in assets/img/. Set image, imageWidth, and imageHeight
// when you change the art. The page does not guess filenames.

const specialsData = {
  // === CHANGE THIS TO SWITCH THE DISPLAYED SPECIAL ===
  // Use the key of the special you want to show right now (e.g. "basic" or "july4")
  current: "seasonalPedi",

  specials: {
    "seasonalPedi": {
      title: 'Our Gift to You This Season<br><span class="text-base font-normal text-[#B89A94]">The Seasonal Pedi · Sugarplum or Peppermint Swirl</span>',
      description: `<p>This season, we wanted to give you more — not charge you more. The Seasonal Pedi is still $55, and still includes everything you'd expect: a full 18-minute massage, hot stones, paraffin wax, cuticle and callus care, and a finishing exfoliation. What's new this year is the hot steam — something we usually only add to our $80 pedicures — built in to help fight the cold and let the warmth really sink in.</p>
<p class="mt-3">Choose Sugarplum or Peppermint Swirl, both vegan, both built on organic olive oil.</p>
<p class="mt-3">Walk-ins welcome — come sit a while and warm up.</p>
<p class="mt-3">Want a set time? Book at <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="https://book.reverienailstx.com/book">book.reverienailstx.com/book</a> or call <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="tel:6822245688">(682) 224-5688</a>.</p>`,
      folder: 'seasonal pedi',
      image: 'assets/img/special-seasonal-pedi-1280.webp',
      imageSrcset: 'assets/img/special-seasonal-pedi-640.webp 640w, assets/img/special-seasonal-pedi-960.webp 960w, assets/img/special-seasonal-pedi-1280.webp 1280w, assets/img/special-seasonal-pedi-1600.webp 1600w',
      imageWidth: 1280,
      imageHeight: 808,
      imageFit: 'contain',
      imageAlt: 'Sugarplum and Peppermint Swirl pedicure trays set for the holidays at Reverie Nails and Spa',
      layout: 'poster'
    },
    "lashTrang": {
      title: 'Lash Special: 25% off for first-time lash clients ✨<br><span class="text-base font-normal text-[#B89A94]">Fuller, fluttery lashes for the holidays 🩷</span>',
      description: `<p class="mb-2">Treat yourself to fuller, fluttery lashes this season. Trang brings more than 15 years of lash artistry to every set, shaping each one to fit your eyes and your style, from soft and natural to full glam.</p>
<ul class="list-none pl-0 my-2 space-y-1">
  <li>✨ First-time lash clients: 25% off</li>
  <li>💕 Returning lash clients: 15% off</li>
  <li>📅 Now through Nov 26, by appointment only</li>
  <li>📲 Book online <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="https://book.reverienailstx.com/book">book.reverienailstx.com/book</a></li>
  <li>Or give us a call <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="tel:6822245688">(682) 224-5688</a></li>
</ul>
<p class="mt-2 text-xs text-[#8B7D74]">Good through Nov 26, 2026. Lashes by appointment only. Can't be combined with other discounts or specials.</p>`,
      folder: 'lash special',
      image: 'assets/img/special-lash-trang-1280.webp',
      imageSrcset: 'assets/img/special-lash-trang-640.webp 640w, assets/img/special-lash-trang-960.webp 960w, assets/img/special-lash-trang-1280.webp 1280w, assets/img/special-lash-trang-1600.webp 1600w',
      imageWidth: 1280,
      imageHeight: 735,
      imageFit: 'contain',
      imageAlt: 'Full lash extension set by Trang at Reverie Nails & Spa',
      layout: 'lash'
    },
    "happyHour": {
      title: 'Your midweek treat, on us ✨<br><span class="text-base font-normal text-[#B89A94]">Slow down, settle in, and make a little time for you 🩷</span>',
      description: `<p class="mb-2">Enjoy 15% OFF ALL services at Reverie, Monday through Thursday before 3 PM.</p>
<p class="mb-2">Come take a seat under the chandeliers, sip something good, and get a little pampering in before the afternoon rush. 🥂✨</p>
<ul class="list-none pl-0 my-2 space-y-1">
  <li>📅 Monday–Thursday · Before 3 PM</li>
  <li>💅 15% OFF all services</li>
  <li>📲 Book online <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="https://book.reverienailstx.com/book">book.reverienailstx.com/book</a></li>
  <li>Or give us a call <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="tel:6822245688">(682) 224-5688</a></li>
</ul>
<p class="mt-2 font-medium text-[#2C2824]">Must Show Post to Redeem!!</p>
<p class="mt-2">Because your week could use a little Reverie ✨</p>`,
      folder: 'happy hour',
      image: 'assets/img/special-happy-hour-800.webp',
      imageWidth: 800,
      imageHeight: 800,
      imageFit: 'contain'
    },
    "pumpkinSpice": {
      title: 'The Pumpkin Spice Espresso Martini<br><span class="text-base font-normal text-[#B89A94]">Reason enough to slow down this fall.</span>',
      description: `<p class="mb-2">Our third espresso martini yet — and maybe the best one. Cinnamon dusted, with a shimmer of gold glitter catching the light across the foam. It's not just a drink, it's your cue to put the day down, sink into the chair, and let us take it from here.</p>
<p class="mb-1 font-medium text-[#2C2824]">How to try it:</p>
<ul class="list-disc pl-5 my-2">
  <li>Walk in anytime we're open — no appointment needed</li>
  <li>Ask your tech for the Pumpkin Spice Espresso Martini</li>
  <li>Stay a while: the service, the break, and the drink are all part of it</li>
</ul>
<p class="mt-2">Pouring now through December, then we'll pour something new.</p>
<p class="mt-1"><a class="font-medium underline text-[#E85A9C] hover:text-[#2C2824]" href="#walk-in">Walk in today ›</a></p>`,
      tag: 'Current Special',
      folder: 'fall special',
      image: 'assets/img/special-pumpkin-spice-800.webp',
      imageWidth: 800,
      imageHeight: 1035,
      imageFit: 'contain'
    },
    "giveaway": {
      title: 'The Reverie VIP Giveaway<br><span class="text-base font-normal text-[#B89A94]">One year of luxury nails — three winners</span>',
      description: `<p class="mb-2">We’re celebrating our community with three exclusive VIP cards. Enter on Instagram for a chance to win a year of luxury nails.</p>
<ul class="list-disc pl-5 my-2">
  <li><strong>Grand prize — VIP Gold:</strong> 25% off for 1 year</li>
  <li><strong>2nd prize — VIP Silver:</strong> 20% off for 1 year</li>
  <li><strong>3rd prize — VIP Bronze:</strong> 15% off for 6 months</li>
</ul>
<p class="mb-1 font-medium text-[#2C2824]">How to enter</p>
<ul class="list-disc pl-5 my-2">
  <li>Follow <a class="underline text-[#E85A9C] hover:text-[#2C2824]" href="https://www.instagram.com/reverienailspa" target="_blank" rel="noopener noreferrer">@ReverieNailSpa</a></li>
  <li>Like the giveaway post</li>
  <li>Tag friends in the comments — every tagged friend is 1 entry (unlimited)</li>
  <li>Share to your story and tag us for a bonus entry</li>
</ul>
<p class="mt-2">Giveaway closes <strong>August 31, 2026 at 11:59 PM CST</strong>. Winners announced <strong>September 1, 2026</strong> on our Instagram story and page.</p>
<p class="mt-1"><a class="font-medium underline text-[#E85A9C] hover:text-[#2C2824]" href="https://www.instagram.com/reverienailspa" target="_blank" rel="noopener noreferrer">Enter on Instagram →</a></p>`,
      tag: 'Giveaway',
      folder: 'give away',
      image: 'assets/img/special-giveaway-800.webp',
      imageWidth: 800,
      imageHeight: 1035,
      imageFit: 'contain'
    },
    "basic": {
      title: 'Military • Veteran • Family • Teacher • Student',
      description: 'Special pricing every day for active-duty military, veterans, and their immediate families, plus teachers and students. Just mention it when you book.',
      tag: 'Everyday',
      folder: 'basic',
      image: 'assets/img/special-everyday-800.webp',
      imageWidth: 800,
      imageHeight: 537
    },
    "july4": {
      title: 'Stars, Stripes & Sparkle Pedicure<br><span class="text-base font-normal text-[#B89A94]">(Limited time: June 26 – July 4)</span>',
      description: `<p class="mb-2">Get ready for the 4th with our festive Stars, Stripes & Sparkle pedicure!</p>

<ul class="list-disc pl-5 my-2">
  <li><strong>$50 Pedicure</strong> — Kids 10 and under get $8 off!</li>
  <li>Fourth of July themed <strong>Jell-o shot</strong></li>
  <li><strong>Prize Box</strong> for kids</li>
  <li>Firework-themed massage oil that leaves you sparkling for your next adventure</li>
</ul>

<p class="mt-2">Perfect for your holiday plans — whether you’re keeping it chill at home or heading out to celebrate.</p>

<p class="mt-1"><strong>Book your spot now while availability lasts. Walk-ins welcome!</strong></p>`,
      tag: 'Limited Time',
      folder: 'fourth of jully',
      image: 'assets/img/special-july4-800.webp',
      imageWidth: 800,
      imageHeight: 1000
    }
    // Add more like "spring", "fall", "holiday" etc.
  },

  defaultText: 'Come relax with us — your time to unwind is waiting.'
};