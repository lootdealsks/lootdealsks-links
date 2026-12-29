// ============================================================
//  LOOT DEALS KS — edit THIS file on GitHub to update the site.
//  New reel? Copy one whole { ... } reel block, paste it at the
//  TOP of the reels list, and change the values. That's it.
//  Keep the commas and quotes exactly as shown.
// ============================================================

window.SITE = {
  title: "Loot Deals KS",
  tagline: "Every reel. Every product link. One place.",
  instagram: "https://www.instagram.com/lootdealsks",
  youtube: "https://www.youtube.com/@KunalSingh21",
  profilePic: "covers/profile.jpg",   // your Instagram DP, shown round at the top
  heroImage: "covers/kunal.webp",     // your cutout photo, left side of every reel cover

  // Email gate: visitors see this many product links free, then
  // "Show more links" asks for their email to unlock the rest.
  freeProductCount: 3,
  // Paste your Google Apps Script web-app URL here so emails land in
  // your Google Sheet, e.g. "https://script.google.com/macros/s/.../exec"
  // (setup in google-apps-script.gs). Leave empty and emails are only
  // saved on the visitor's phone, not sent anywhere.
  emailEndpoint: "https://script.google.com/macros/s/AKfycbwAddsy63OPchRAeaPOoKQ5YwASQAE8xt0Zt26OqRRpSxNIZVUrNe2ixvaWzf_b7CC0Sg/exec",
  emailHeadline: "Unlock all product links",
  emailText: "Enter your email to see every link from this reel — plus get the best deals first.",

  reels: [
    {
      id: "westside-jeans-under-999",
      title: "Westside Sale — Jeans Under ₹999",
      store: "Westside",
      date: "30 Dec 2026",
      cover: "covers/westside-jeans.jpg",
      reelUrl: "",
      coupon: "",
      products: [
        { name: "Dark Brown Barrel Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-dark-brown-solid-barrel-fit-mid-rise-jeans-301078091?Color=Brown" },
        { name: "Light Blue Barrel Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-light-blue-mid-wash-barrel-fit-mid-rise-jeans-301078092?Color=Blue" },
        { name: "Grey Barrel Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-grey-wash-mid-waist-barrel-fit-jeans-301064458?Color=Grey" },
        { name: "Blue Baggy Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-blue-mid-wash-baggy-fit-mid-rise-jeans-301075047?Color=Blue" },
        { name: "Black Barrel Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-black-barrel-fit-mid-rise-jeans-301078093?Color=Black" },
        { name: "Off-White Barrel Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-off-white-wash-mid-waist-barrel-fit-jeans-301064459?Color=White" },
        { name: "Dark Blue Faded Relaxed Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-dark-blue-faded-relaxed-fit-mid-rise-jeans-301087649?Color=Blue" },
        { name: "Blue Cargo Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-blue-wash-mid-waist-relaxed-fit-jeans-301070327?Color=Blue" },
        { name: "Blue Barrel Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-blue-washed-barrel-fit-mid-rise-jeans-301082989?Color=Blue" },
        { name: "Blue Loose Fit Jeans", price: "₹999", url: "https://www.westside.com/products/nuon-blue-wash-mid-waist-loose-fit-jeans-301066261?Color=Blue" }
      ]
    },
    {
      id: "westside-sale-under-999",          // becomes the link: yoursite/#westside-sale-under-999
      title: "Westside Sale — Under ₹999",
      store: "Westside",
      date: "28 Dec 2026",
      cover: "covers/westside.jpg",           // upload cover images into the covers/ folder
      reelUrl: "https://www.instagram.com/reel/DhgZ0FIil4Y/",
      coupon: "",                             // e.g. "EXTRA10" — leave empty if none
      products: [
        { name: "Off-White Linen Shirt",        price: "₹999", url: "https://www.westside.com/products/ascot-off-white-pinstriped-relaxed-fit-linen-shirt-301074076" },
        { name: "Brown Striped T-Shirt",        price: "₹499", url: "https://www.westside.com/products/ascot-brown-striped-relaxed-fit-cotton-t-shirt-301082824" },
        { name: "White Cotton Chinos",          price: "₹499", url: "https://www.westside.com/products/eta-white-relaxed-fit-mid-rise-cotton-chinos-301046794" },
        { name: "Beige Cotton-Blend Jacket",    price: "₹999", url: "https://www.westside.com/products/eta-beige-relaxed-fit-cotton-blend-jacket-301074097" },
        { name: "Dark Blue Oversized Jacket",   price: "₹999", url: "https://www.westside.com/products/nuon-dark-blue-crinkle-textured-oversized-jacket-301077571" },
        { name: "Beige Cotton-Blend Shirt",     price: "₹999", url: "https://www.westside.com/products/ascot-beige-contrast-detailed-relaxed-fit-cotton-blend-shirt-301072295" },
        { name: "Beige Textured Knit Shirt",    price: "₹999", url: "https://www.westside.com/products/ascot-beige-textured-knit-relaxed-fit-shirt-301072302" },
        { name: "Navy Slim-Fit Shirt",          price: "₹999", url: "https://www.westside.com/products/wes-formals-navy-solid-slim-fit-cotton-shirt-301052065" },
        { name: "Black Oversized Jacket",       price: "₹999", url: "https://www.westside.com/products/nuon-black-crinkle-textured-oversized-jacket-301077571" },
        { name: "Beige Relaxed-Fit Jacket",     price: "₹999", url: "https://www.westside.com/products/wes-casuals-beige-relaxed-fit-jacket-301052055" }
      ]
    },
    {
      id: "zara-year-end-sale",
      title: "Zara Year End Sale — 10 Deals",
      store: "Zara",
      date: "25 Dec 2026",
      cover: "covers/zara.jpg",
      reelUrl: "https://www.instagram.com/reel/DhYyc61vXch/",
      coupon: "",
      products: [
        { name: "Striped Linen Shirt",          price: "₹2,150", url: "https://www.zara.com/in/en/100-linen-regular-fit-shirt-p02610303.html" },
        { name: "Sand Linen Shirt Origins",     price: "₹2,750", url: "https://www.zara.com/in/en/100-linen-regular-fit-shirt-p03692308.html?v1=549535282" },
        { name: "Green Linen-Lyocell Shirt",    price: "₹1,950", url: "https://www.zara.com/in/en/fluid-linen---lyocell-shirt-p06089465.html" },
        { name: "Oyster-White Overshirt",       price: "₹2,750", url: "https://www.zara.com/in/en/fluid-relaxed-fit-overshirt-p03715807.html" },
        { name: "Navy Linen Trousers",          price: "₹2,150", url: "https://www.zara.com/in/en/100-linen-relaxed-fit-trousers-p02634325.html" },
        { name: "Ecru Cotton-Linen Trousers",   price: "₹2,150", url: "https://www.zara.com/in/en/cotton-linen-relaxed-fit-trousers-p00706670.html?v1=551506082" },
        { name: "Navy Seersucker Trousers",     price: "₹2,150", url: "https://www.zara.com/in/en/seersucker-straight-leg-trousers-p02735321.html" },
        { name: "Beige Pleated Chino",          price: "₹1,950", url: "https://www.zara.com/in/en/pleated-straight-leg-chino-trousers-p06887452.html?v1=545479699" },
        { name: "Brown Hemp-Cotton Trousers",   price: "₹2,750", url: "https://www.zara.com/in/en/hemp-cotton-relaxed-fit-trousers-p03692304.html?v1=547042329" },
        { name: "Textured Cable-Knit Vest",     price: "₹1,450", url: "https://www.zara.com/in/en/textured-cable-knit-vest-p05755331.html" }
      ]
    }

    // ← paste new reels above this line (newest first)
  ]
};
