// Central config — easy for the studio to update.
export const SITE = {
  name: "ManScape Texas",
  bookingUrl: "https://booking.manscapetexas.com", // TODO: swap for real booking system (e.g. Mangomint)
  phoneDisplay: "877.800.TRIM (8746)",
  phoneTel: "+18778008746",
  phoneSms: "+18778008746",
  email: "info@manscapetexas.com",
  address: {
    line1: "5810 Collin McKinney Parkway",
    line2: "Suite 203",
    city: "McKinney, TX 75070",
  },
  mapQuery:
    "5810 Collin McKinney Parkway Suite 203, McKinney, TX 75070",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
  hours: [
    { day: "Sunday", time: "Closed" },
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "10:30 AM – 5:00 PM" },
    { day: "Wednesday", time: "10:30 AM – 5:00 PM" },
    { day: "Thursday", time: "10:30 AM – 5:00 PM" },
    { day: "Friday", time: "10:30 AM – 5:00 PM" },
    { day: "Saturday", time: "10:30 AM – 5:00 PM" },
  ],
};
