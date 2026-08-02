// Centralized restaurant contact info — update here and it propagates everywhere

export const RESTAURANT = {
  name: 'Dua Restaurant Maripur',
  urduName: 'دعا ریسٹورینٹ',
  phoneLocal: '03122121445',
  phoneIntl: '+923122121445',       // +92 + 3122121445 (drop leading 0)
  whatsappNumber: '923122121445',   // WhatsApp format: no +, no spaces
  address: {
    street: 'Mauripur Rd, Hingorabad Lyari',
    city: 'Karachi',
    country: 'Pakistan',
  },
  hours: {
    status: 'Open Now',
    closes: '2:30 AM',
  },
  rating: {
    stars: 4.2,
    reviews: 3955,
  },
  priceRange: 'Rs 1–5,000',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dua+Restaurant+Maripur+Mauripur+Road+Karachi',
  mapEmbedUrl: 'https://www.google.com/maps?q=Mauripur+Road+Hingorabad+Lyari+Karachi+Pakistan&output=embed',
}

// Pre-built WhatsApp links
export const WHATSAPP_LINKS = {
  order: `https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam%20o%20Alaikum%2C%20I%27d%20like%20to%20place%20an%20order%20from%20Dua%20Restaurant`,
  inquiry: `https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam%20o%20Alaikum%2C%20I%27d%20like%20to%20inquire%20about%20Dua%20Restaurant`,
  reservation: `https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam%20o%20Alaikum%2C%20I%27d%20like%20to%20make%20a%20reservation%20at%20Dua%20Restaurant`,
  general: `https://wa.me/${RESTAURANT.whatsappNumber}`,
}

export const PHONE_LINK = `tel:${RESTAURANT.phoneIntl}`

export function whatsappLinkWithMessage(message: string): string {
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function whatsappLinkForOrder(itemName: string): string {
  return whatsappLinkWithMessage(`Assalam o Alaikum! I'd like to order: ${itemName}`)
}
