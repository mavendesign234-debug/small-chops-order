/**
 * SMALL-CHOPS ORDER PAGE CONFIGURATION
 * ------------------------------------
 * Edit this file to update your business name, WhatsApp number,
 * packs, prices, photos, and delivery areas.
 */
window.SMALL_CHOPS_CONFIG = {
  // Your business name shown at the top and inside every WhatsApp order
  businessName: "Naija Chop Box",

  // Short intro shown under your business name
  intro:
    "Fresh, hot small chops made for parties, hangouts, and weekend cravings. Pick a pack below and send your complete order in one WhatsApp message.",

  // Your WhatsApp receiving number in international format WITHOUT '+' or spaces.
  // Example for Nigerian number 0803 123 4567 -> "2348031234567"
  whatsappNumber: "2349126549468",

  // Currency symbol used for all prices
  currency: "₦",

  // List of 3 packs: name, price (number in Naira), photo path, and what's included
  packs: [
    {
      id: "classic-box",
      name: "Classic Chop Box",
      price: 4500,
      photo: "assets/classic-pack.jpg",
      photoAlt: "Classic Chop Box with golden puff-puff, samosas, spring rolls, and peppered gizzard",
      items: [
        "6 golden puff-puff",
        "2 crispy meat samosas",
        "2 vegetable spring rolls",
        "2 peppered gizzard skewers",
      ],
    },
    {
      id: "sharing-box",
      name: "Friends & Family Box",
      price: 12500,
      photo: "assets/sharing-pack.jpg",
      photoAlt: "Friends and Family sharing box packed with puff-puff, samosas, spring rolls, gizzard, and chicken wings",
      items: [
        "18 golden puff-puff",
        "6 crispy meat samosas",
        "6 vegetable spring rolls",
        "6 peppered gizzard skewers",
        "4 spicy grilled chicken wings",
      ],
    },
    {
      id: "party-tray",
      name: "Party Celebration Tray",
      price: 28000,
      photo: "assets/party-tray.jpg",
      photoAlt: "Large Party Celebration Tray of Nigerian small chops for events",
      items: [
        "40 golden puff-puff",
        "12 crispy meat samosas",
        "12 vegetable spring rolls",
        "12 peppered beef & gizzard skewers",
        "10 roasted chicken pieces",
      ],
    },
  ],

  // Delivery areas shown in the order form dropdown
  deliveryAreas: [
    "Lekki Phase 1",
    "Victoria Island",
    "Ikoyi",
    "Ikeja",
    "Surulere",
    "Yaba",
    "Gbagada",
    "Ajah",
  ],
};
