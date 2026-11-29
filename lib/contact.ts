// lib/contact.ts
export const contact = {
  email: "kontakt@fedox-facilityservices.de",
  phone: "0231 53035483",
  phoneTel: "+4923153035483",
  mobile: "0163 8672944",
  mobileTel: "+491638672944",
  website: "https://www.fedox-facilityservices.de",
  whatsapp: "https://wa.me/491638672944",
  instagram: "https://instagram.com/fedox.facility",
  address: {
    street: "Güntherstraße 42d",
    zip: "44143",
    city: "Dortmund",
  },
  // Vom Kunden per WhatsApp bestaetigt 29.11.2026, gleich im Google-Unternehmensprofil
  openingHoursText: "Mo bis So 06:00 bis 19:00 Uhr",
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "06:00",
    closes: "19:00",
  },
  foundingDate: "2020-09-30",
} as const

export type Contact = typeof contact
