/**
 * Local area landing pages (/mortgage-broker-<suburb>).
 * Rules: only facts already verified in src/data/site.ts or published
 * elsewhere on the site. No prices, no population figures, no
 * government scheme thresholds.
 */
import { site } from '@/data/site';

const office = site.offices[0];
const officeLine = `${office.address}, ${office.suburb}`;

const costAnswer =
  'For most residential home loans, our broking service is provided at no direct cost to you. We are paid a commission by the lender you choose once your loan settles. Commissions and how we are paid are disclosed to you in writing before you apply.';

export interface SuburbPage {
  slug: string;
  suburb: string;
  title: string;
  description: string;
  heading: string;
  lede: string;
  localHeading: string;
  localBody: string[];
  /** Service ids from src/data/services */
  services: string[];
  /** Article ids from src/content/articles */
  articles: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const suburbPages: Record<
  'mickleham' | 'craigieburn' | 'kalkalloDonnybrook',
  SuburbPage
> = {
  mickleham: {
    slug: 'mortgage-broker-mickleham',
    suburb: 'Mickleham',
    title: 'Mortgage Broker Mickleham | Influx Financial',
    description:
      'Local mortgage broker in Mickleham. Visit our Cityside Drive office or book a free 30-minute consultation. Home loans compared across 70+ lenders.',
    heading: 'Mortgage broker in Mickleham',
    lede: 'Influx Financial is based in Mickleham. We compare home loans from more than 70 lenders and look after the paperwork from your first chat through to settlement.',
    localHeading: 'A local broker you can sit down with',
    localBody: [
      `Our office is at ${officeLine}. Come in and talk it through in person, or book a phone or video appointment if that suits you better.`,
      'Many homes in Mickleham are new builds and house and land packages. A loan for a new build is paid out in stages as the home goes up, so it works differently from a loan on an established home. We explain how each stage works before you sign anything.',
      'Because mortgage broking and accounting sit under one roof here, your loan and your tax position can be looked at together. That is especially useful if you are self-employed or buying an investment property.',
    ],
    services: [
      'first-home-buyers',
      'construction-loans',
      'home-loans',
      'refinancing',
      'investment-loans',
      'self-employed-loans',
    ],
    articles: [
      'house-and-land-finance-melbourne-north',
      'how-much-deposit-do-you-need',
      'what-is-pre-approval',
    ],
    faqs: [
      {
        question: 'Where is your Mickleham office?',
        answer: `We are at ${officeLine}. Call ${office.phone} to arrange a time, or book a free consultation online.`,
      },
      {
        question: 'How much does it cost to use a mortgage broker in Mickleham?',
        answer: costAnswer,
      },
      {
        question: 'Can you help with a house and land package in Mickleham?',
        answer:
          'Yes. We arrange construction loans, which are released in stages as your home is built, and we stay involved until the final payment is made.',
      },
      {
        question: 'Do I have to visit the office?',
        answer:
          'No. Appointments can be in person, by phone or by video, and loan applications are handled electronically from start to finish.',
      },
    ],
  },
  craigieburn: {
    slug: 'mortgage-broker-craigieburn',
    suburb: 'Craigieburn',
    title: 'Mortgage Broker Craigieburn | Influx Financial',
    description:
      'Mortgage broker for Craigieburn, based next door in Mickleham. Compare home loans across 70+ lenders and book a free 30-minute consultation.',
    heading: 'Mortgage broker for Craigieburn',
    lede: 'Our office is next door in Mickleham, and Craigieburn is one of the areas we know best. We compare home loans from more than 70 lenders and manage the process through to settlement.',
    localHeading: 'Home loan help close to home',
    localBody: [
      'Whether you are buying your first home in Craigieburn, refinancing or investing, lenders assess income, deposits and property types differently. We compare options across our panel and recommend the ones that suit your situation.',
      `You can meet us at ${officeLine}, or book a phone or video appointment at a time that works for you.`,
      'Mortgage broking and accounting sit under one roof here, so your loan and your tax position can be looked at together.',
    ],
    services: [
      'first-home-buyers',
      'home-loans',
      'refinancing',
      'investment-loans',
      'construction-loans',
      'debt-consolidation',
    ],
    articles: [
      'first-home-buyer-guide-craigieburn',
      'fixed-vs-variable-home-loans',
      'what-does-refinancing-cost',
    ],
    faqs: [
      {
        question: 'Do you have an office in Craigieburn?',
        answer: `Our office is in Mickleham, the suburb next to Craigieburn, at ${officeLine}. We also offer phone and video appointments.`,
      },
      {
        question: 'How much does it cost to use a mortgage broker in Craigieburn?',
        answer: costAnswer,
      },
      {
        question: 'Can you help first home buyers in Craigieburn?',
        answer:
          'Yes. First home buyers are a large part of what we do. We work out what you can borrow, explain the deposit options and guide you from pre-approval to settlement.',
      },
      {
        question: 'Do you only help clients in Craigieburn?',
        answer:
          "No. We work with buyers, refinancers and investors across Melbourne's northern suburbs and beyond, with phone and video appointments Australia-wide.",
      },
    ],
  },
  kalkalloDonnybrook: {
    slug: 'mortgage-broker-kalkallo-donnybrook',
    suburb: 'Kalkallo & Donnybrook',
    title: 'Mortgage Broker Kalkallo & Donnybrook | Influx Financial',
    description:
      'Mortgage broker for Kalkallo and Donnybrook, based nearby in Mickleham. Compare home loans across 70+ lenders and book a free 30-minute consultation.',
    heading: 'Mortgage broker for Kalkallo and Donnybrook',
    lede: 'Kalkallo and Donnybrook sit just along the corridor from our Mickleham office. We compare home loans from more than 70 lenders and manage the paperwork from your first chat through to settlement.',
    localHeading: 'A broker who knows the corridor',
    localBody: [
      `We are a short drive away at ${officeLine}, so an in-person appointment is easy to arrange. Phone and video appointments are available too if that suits you better.`,
      'A lot of buying in these suburbs involves new builds and house and land packages. A loan for a new build is paid out in stages as the home goes up, which works differently from a loan on an established home, and some lenders handle those stages better than others. We talk through how each stage works before you sign anything.',
      'Lenders also take different views on newer estates when it comes to valuations and acceptable security. Comparing across a panel rather than going to one bank matters more here than it does in established suburbs.',
      'Mortgage broking and accounting sit under one roof here, so your loan and your tax position can be looked at together. That is especially useful if you are self-employed or buying an investment property.',
    ],
    services: [
      'first-home-buyers',
      'construction-loans',
      'home-loans',
      'refinancing',
      'investment-loans',
      'self-employed-loans',
    ],
    articles: [
      'house-and-land-finance-melbourne-north',
      'how-much-deposit-do-you-need',
      'what-is-pre-approval',
    ],
    faqs: [
      {
        question: 'Do you have an office in Kalkallo or Donnybrook?',
        answer: `Our office is nearby in Mickleham, at ${officeLine}. Call ${office.phone} to arrange a time, or book a free consultation online. We also offer phone and video appointments.`,
      },
      {
        question: 'How much does it cost to use a mortgage broker in Kalkallo or Donnybrook?',
        answer: costAnswer,
      },
      {
        question: 'Can you help with a house and land package?',
        answer:
          'Yes. We arrange construction loans, which are released in stages as your home is built, and we stay involved until the final payment is made.',
      },
      {
        question: 'Can you help first home buyers in these suburbs?',
        answer:
          'Yes. First home buyers are a large part of what we do. We work out what you could borrow, explain the deposit options and guide you from pre-approval through to settlement.',
      },
      {
        question: 'Do you only help clients in Kalkallo and Donnybrook?',
        answer:
          "No. We work with buyers, refinancers and investors across Melbourne's northern suburbs and beyond, with phone and video appointments Australia-wide.",
      },
    ],
  },
};
