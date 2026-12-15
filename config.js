/*
  PRECISION MOBILE DETAILING: SITE SETTINGS
  This is the only file you need to edit for day-to-day changes.
  Change text between the quotes, save, and refresh the page.

  Everything in this file is public. Don't type private notes,
  old offers or your home address here.
*/
window.SITE = {

  // ---------- PHONE ----------
  // Number that receives quote texts and calls. Digits only, with +1.
  phone: "+19493751329",
  // Change to true once you've checked the number above.
  phoneConfirmed: false,

  // ---------- SERVICES ----------
  // price:    "" shows "Request a quote". Example: "From $50"
  // includes: what's in the package. Example: ["Hand wash and dry", "Windows"]
  // Change servicesConfirmed to true once you offer all services listed.
  servicesConfirmed: false,
  services: [
    { name: "Exterior Wash",   about: "For the outside of your car, truck or SUV.", includes: [], price: "" },
    { name: "Interior Detail", about: "For the inside of your vehicle.",            includes: [], price: "" },
    { name: "Full Detail",     about: "Interior and exterior together.", includes: [], price: "" }
  ],

  // ---------- SERVICE AREA ----------
  // Add a nearby city only if you'll drive there. Example: ["Vista", "Escondido"]
  nearbyCities: [],

  // ---------- FAQ ANSWERS ----------
  // A question stays hidden until you write its answer.
  faq: {
    "How far do you travel?": "",
    "Do I need to provide water?": "",
    "Do I need to provide power?": "",
    "How long does a detail take?": "",
    "How do I pay?": ""
  },

  // ---------- GOOGLE ----------
  // Paste the full https:// links. Each button stays hidden until its link is here.
  googleReadReviewsUrl: "",
  googleLeaveReviewUrl: "",

  // Real customer quotes only, with permission.
  // Example: { quote: "Their exact words.", name: "First name" }
  reviews: [],

  // ---------- SOCIAL ----------
  instagram: "precisionpromobiledetailing",

  // ---------- PREVIEW BAR ----------
  // Shows the list of unconfirmed details and asks search engines not to
  // list the page. Change to false when you're ready to launch.
  preview: true
};
