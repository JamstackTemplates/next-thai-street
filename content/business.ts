// Shared business details. Name and description come from site.config.json;
// setup literals live as top-level double-quoted exports below.
import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

export const kitchenName = config.name;
export const kitchenDescription = config.description;
export const thaiName: string = "ซอยสบาย";
export const headline: string = "Wok-hot Thai street food, as fiery as you like.";
export const introduction: string = "Stir-fries, curries and noodles cooked to order on Melbourne’s friendliest soi. Pick your heat from mai phet to phet mak mak.";
export const publicEmail = "hello@example.com";
export const publicPhone: string = "(03) 5550 4127";
export const mapAddress: string = "Queen Victoria Market, corner of Queen and Victoria Streets, Melbourne, VIC, 3000, AU";
export const heroSignLocation: string = "Melbourne";
export const openingSchedule: string = "Tu-Th 11:30–21:30; Fr 11:30–22:30; Sa 12:00–22:30; Su 12:00–21:00";
export const openingHours = parseOpeningHours(openingSchedule);

export interface Business {
  /** Public display name; derived from site.config.json's name. */
  name: string;
  /** Optional name in Thai script, used beside the wordmark and on the soi signs. */
  thaiName: string;
  /** Short hero headline used on Home, metadata and social image alt text. */
  tagline: string;
  /** Plain-text introduction used on Home, fallback metadata and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public number as written locally; blank hides it. */
  phone: string;
  /** Comma-joined postal address for display, maps and structured data; blank hides them. */
  mapAddress: string;
  /** City/suburb label shown on the hero shopfront sign; blank hides it. */
  signLocation: string;
  /**
   * Kitchen hours, one entry per weekday, in site.config.json's timeZone (or empty when blank).
   * Same-day intervals only: overnight hours fail validation.
   */
  hours: OpeningHours[];
  /** Shown on Menu and in the footer. */
  allergenNote: string;
  /** Shown on Menu. */
  priceNote: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Must say nothing is booked or confirmed until the kitchen replies. */
    introduction: string;
    /** Suggestions for the message text, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: kitchenName,
  thaiName,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  mapAddress,
  signLocation: heroSignLocation,
  hours: openingHours,
  allergenNote: 'Our woks and fryers are shared, and we cook with peanuts, shellfish, fish sauce, gluten and soy every day. We can’t promise any dish is free of an allergen, so tell us about allergies when you order.',
  priceNote: 'Prices in AUD, GST included. Order and pay at the counter. Every dish is cooked to order.',
  enquiries: {
    title: 'Send us an enquiry',
    introduction: 'Planning a group table, an office lunch or an event? Tell us about it and we’ll reply by email. Nothing is booked or confirmed until we do.',
    usefulToInclude: [
      'The type of enquiry: group table, catering or event',
      'The date and time',
      'The number of people',
      'The suburb, for catering and events',
      'Preferred chilli levels',
      'Any allergies or dietary needs',
    ],
  },
};

/** One-line address for display and structured data. */
export function addressLine(address = business.mapAddress): string {
  return address;
}

/** tel: link for the public phone number. */
export function phoneHref(phone = business.phone): string {
  const trimmed = phone.trim();
  if (trimmed.startsWith('+')) return `tel:+${trimmed.replace(/\D/g, '')}`;
  return `tel:${trimmed.replace(/[^\d+]/g, '')}`;
}
