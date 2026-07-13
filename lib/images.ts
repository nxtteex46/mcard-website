// Real imagery — hero/highlight/story photos come from mcardmall.com's own CDN
// (media-mapps.mcardmall.com), matching the real promotions they link to.
// Lifestyle/dining photos come from the mall CDNs in the same group.
// encodeURI handles the spaces in some Siam Paragon filenames.
const e = (u: string) => encodeURI(u);

const LS = "https://media.themalllifestore.com/";
const SP = "https://d35olvpjiryw4j.cloudfront.net/public/media/";
const EQ = "https://www.emquartier.co.th/wp-content/uploads/";
const MC = "https://media-mapps.mcardmall.com/";

/* full-bleed hero banners (landscape) — real mcardmall.com campaign banners.
   Order matches dict.heroSlides: 7900, 7940, 7951, 8032 */
export const heroSlides = [
  `${MC}assets/image-hero-banner/ecb8cb501c3e7f250ed937a24aeca1021d901b60.jpg`,
  `${MC}assets/image-hero-banner/3de1da57933f1330e7198ea2972928e666711ab4.jpg`,
  `${MC}assets/image-hero-banner/93077ef84d6675640b4d78bb166eed66afa8fb41.jpg`,
  `${MC}assets/image-hero-banner/cb2e9dfc53da5f6cc990703e0c964f143f6a0e11.jpg`,
];

/* campaign cards — real mcardmall.com promotion images.
   Order matches dict.highlights.items: 7900, 7940, 7951, 8032, 8024, 7959 */
export const highlightPhotos = [
  `${MC}items/7900/b9bdd8de5df0bd68b82ece750cef9b205352259a.jpg`,
  `${MC}items/7940/f140826ed63ae4f4f992388675a923ae2e841e86.jpg`,
  `${MC}items/7951/787e8537e5ce63649e367496b480c63f9dfe2b24.jpg`,
  `${MC}items/8032/f057179e6d08b4892115687b65fbdd5bc53df160.jpg`,
  `${MC}assets/image-hero-banner/0d1257031bd78fae92013d23d47822e7845f5b6a.jpg`,
  `${MC}assets/image-hero-banner/d311cab2eec826229f4bd72922bf7d7d427f6c5f.jpg`,
];

/* promotion explorer cards — order matches dict.promo.items (12 items).
   Combines the campaign + lifestyle pools so every card gets a distinct photo. */
export const promoPhotos = [
  `${MC}items/7900/b9bdd8de5df0bd68b82ece750cef9b205352259a.jpg`,
  `${MC}items/7940/f140826ed63ae4f4f992388675a923ae2e841e86.jpg`,
  `${MC}items/7951/787e8537e5ce63649e367496b480c63f9dfe2b24.jpg`,
  `${MC}items/8032/f057179e6d08b4892115687b65fbdd5bc53df160.jpg`,
  `${MC}assets/image-hero-banner/0d1257031bd78fae92013d23d47822e7845f5b6a.jpg`,
  `${MC}assets/image-hero-banner/d311cab2eec826229f4bd72922bf7d7d427f6c5f.jpg`,
  e(`${LS}gourmet_eats_5b4659b2fe.jpg`),
  e(`${SP}665c7f8e-a805-4273-9746-065659ee6310/LV_New Store_update 4 Dec_Cover.jpg`),
  e(`${LS}Korean_food_shutterstock_2393330767_copy_7e943793ea.jpg`),
  e(`${SP}89990872-8b1d-43f1-bd75-885df4d7bb79/Chow Tai Fook Jewellery_00008.jpg`),
  e(`${LS}cafe_menu_7b4dc2be1a.jpg`),
  e(`${EQ}2025/04/S__11935757.jpg`),
];

/* M Story cards — order matches dict.story.items: 7726, 7313, 7689 */
export const storyPhotos = [
  `${MC}items/7726/79da78224c3db6fdfc0f3e1619526543c7d92e8c.jpg`,
  `${MC}items/7313/e905c66ce2a384dfbf98981d1f87b5175cd44204.jpg`,
  `${MC}items/7689/78cd7fc8c0343b9c19fc5a8e4333ab12a6026aa1.jpg`,
];

/* lifestyle privilege cards — generated to match the 8 visible categories */
export const privilegePhotos = [
  "/privileges/dining.webp",
  "/privileges/shopping.webp",
  "/privileges/travel.webp",
  "/privileges/chill.webp",
  "/privileges/beauty.webp",
  "/privileges/play.webp",
  "/privileges/event.webp",
  "/privileges/global.webp",
];

/* dining strip (Lifestore food) */
export const diningPhotos = [
  e(`${LS}gourmet_eats_5b4659b2fe.jpg`),
  e(`${LS}Korean_food_shutterstock_2393330767_copy_7e943793ea.jpg`),
  e(`${LS}salad_and_steak_shutterstock_671893249_53d1079fc9.jpg`),
  e(`${LS}italian_menu_5e0f5c0fe9.jpeg`),
  e(`${LS}cafe_menu_7b4dc2be1a.jpg`),
  e(`${LS}header_menu_japanese_e627551abf.jpg`),
];

/* luxury brand logos (EmQuartier, transparent PNG) */
export const brandLogos = [
  e(`${EQ}2025/04/Chanel_logo-no_words.svg_.png`),
  e(`${EQ}2025/06/paul-smith-logo.png`),
  e(`${EQ}2025/03/Off-White_Logo.svg_-1536x279.png`),
  e(`${EQ}2025/04/Calvin-Klein-Logo-scaled-e1745987617412.png`),
  e(`${EQ}2025/04/ALEXANDER-WANG-logo.png`),
  e(`${EQ}2025/05/Fred-Perry-Logo-before-2010.png`),
];

/* full-width feature image */
export const joinPhoto = e(`${SP}729a12f3-82b2-496f-912c-773556b086d8/spwsiamparagon141.webp`);
