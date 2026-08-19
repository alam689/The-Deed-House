/**
 * Every string on the site, in both languages.
 *
 * Bangla is a first-class language here, not a bolt-on: in `bn` the whole page
 * reads in Bangla (including the numerals), while `en` keeps the original
 * bilingual copy where a Bangla term is the term of art — উৎসে কর has no
 * English equivalent a দলিল লেখক would recognise.
 */

import { appEn, appBn } from './app'

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'bn', label: 'বাংলা', name: 'Bangla' },
]

const en = {
  langName: 'English',

  a11y: {
    skip: 'Skip to content',
    theme: 'Colour theme',
    language: 'Language',
    numerals: 'Numeral system',
    light: 'Light',
    dark: 'Dark',
    account: 'Account menu',
  },

  brand: { name: 'The Deed House', bn: 'দলিলখানা', city: 'Dhaka, Bangladesh' },

  nav: {
    problem: 'Why the sheet',
    modules: 'Modules',
    pipeline: 'Pipeline',
    pricing: 'Pricing',
    demo: 'Book a demo',
    dashboard: 'Dashboard',
    signIn: 'Sign in',
    signOut: 'Sign out',
    backToSite: 'Back to the site',
  },

  hero: {
    eyebrow: 'Land registration software for Bangladesh · ',
    titleA: 'Every deed begins with a number the client ',
    titleEm: "doesn't trust",
    titleB: '.',
    lede:
      'The Deed House turns registration maths — উৎসে কর, স্ট্যাম্প ডিউটি, স্থানীয় সরকার কর, রেজিস্ট্রেশন ফি — into an itemised sheet your client can read in thirty seconds. Then it tracks the file all the way to the অবিকল নকল.',
    ctaPrimary: 'Book a demo',
    ctaSecondary: 'See the modules',
    note:
      'Built for দলিল লেখক chambers, land consultancies, and housing-project registration desks. Try the sheet — it is the live product, not a picture of one.',
  },

  sheet: {
    title: 'Registration cost sheet',
    titleBn: 'খরচের হিসাব',
    fields: {
      land: 'Land',
      landUnit: 'শতাংশ',
      rate: 'Mouza rate',
      rateUnit: '/অযুতাংশ',
      src: 'Source tax',
      srcUnit: '/শতাংশ',
    },
    groups: {
      value: 'Land value · ভূমির মূল্য',
      govt: 'Payable to government · পে-অর্ডার',
      ours: 'Chamber charges · আমাদের খরচ',
    },
    rows: {
      value: 'Land area × mouza rate',
      src: 'উৎসে কর, §125',
      loc: 'স্থানীয় সরকার কর',
      stamp: 'স্ট্যাম্প ডিউটি',
      reg: 'রেজিস্ট্রেশন ফি',
      copy: 'অবিকল নকল',
      office: 'অফিস খরচ',
      pkg: 'Stamp, cartridge, court fee, compose, লেখক',
    },
    rateLabels: { copy: '1 copy', pkg: 'package', perShotangsho: '/শতাংশ' },
    total: 'মোট Total',
    footA: ' of this sheet is government tax you do not control. Your chamber’s share is ',
    footB: ' — and the client can see exactly which is which.',
  },

  problem: {
    eyebrow: 'Why the sheet decides the client',
    title: 'Nobody wins a land client on price. You win on the sheet.',
    lede:
      'More than ninety percent of a registration bill is tax the chamber never touches. The client cannot judge your fee — so they judge your arithmetic. Three things lose the job before the fee is ever discussed.',
    items: [
      {
        tag: '01 · ROUNDING',
        title: 'Round numbers are a tell',
        body:
          'Hand-written quotes round every line up to something tidy. Clients who check the percentage find the gap, and the gap is what they remember about you.',
      },
      {
        tag: '02 · THE LUMP SUM',
        title: 'One “package” line undoes the rest',
        body:
          'A sheet that names Sonali Bank, the branch and the exact rate on four lines, then hides eight items behind a single figure, spends its credibility in the last row.',
        fig: 'stamp · cartridge · হলফ · notice · court fee · commission · compose · যাতায়াত',
      },
      {
        tag: '03 · THE GAP AFTER',
        title: 'Files go quiet between offices',
        body:
          'Registration is the beginning. নামজারি takes another 45–60 days at the AC (Land) office, and that silence is where chambers lose the repeat work.',
        fig: 'সাব-রেজিস্ট্রি → এসি ল্যান্ড → ভূমি অফিস',
      },
    ],
  },

  modules: {
    eyebrow: 'What the chamber runs on',
    title: 'Four modules, one file.',
    lede:
      'Every client is one record — quotation, papers, stage, and copy — from the first phone call to the deed in hand.',
    items: [
      {
        bn: 'খরচের হিসাব',
        title: 'Instant cost sheets',
        body:
          'Mouza rate in, itemised sheet out. Source-tax slabs stored per thana, so §125 is never guessed.',
        points: [
          'Every line shows its own rate',
          'Bengali or Latin numerals, one toggle',
          'Exports as a branded PDF quotation',
        ],
      },
      {
        bn: 'কাগজপত্র',
        title: 'Document checklists',
        body:
          'The ক্রেতা and দাতা lists build themselves from the deed type. You chase what is missing, not what you remember.',
        points: [
          'NID, TIN return, ছবি — both sides',
          'মূল দলিল, নামজারি, খাজনা রশিদ',
          'Automatic reminder when a paper is overdue',
        ],
      },
      {
        bn: 'ফাইল ট্র্যাকিং',
        title: 'Case pipeline',
        body:
          'Where every file stands, visible to the whole chamber — pay-orders issued, deed executed, mutation lodged.',
        points: [
          'Pay-order register by bank and branch',
          'Ageing alerts on stalled মামলা',
          'Assignment across লেখক and সহকারী',
        ],
      },
      {
        bn: 'ক্লায়েন্ট পোর্টাল',
        title: 'The client’s own view',
        body:
          'Your client opens the same sheet you sent and the same stage you see. The phone stops ringing about the package line.',
        points: [
          'Shareable link, no login to install',
          'Stage updates by SMS in Bangla',
          'Certified copy delivered to the portal',
        ],
      },
    ],
  },

  pipeline: {
    eyebrow: 'The registration sequence',
    title: 'Four stages, and the chamber is paid at each one.',
    lede:
      'Most software stops at the sub-registrar’s door. The revenue does not — mutation, land tax and the certified copy are separate jobs, and they belong on the same file.',
    stages: [
      {
        bn: 'দলিল সম্পাদন',
        en: 'Drafting',
        body: 'Deed drawn, cost sheet approved by the client, pay-orders cut to the registrar’s branch.',
        meta: '3–7 days',
      },
      {
        bn: 'রেজিস্ট্রেশন',
        en: 'Execution',
        body: 'Executed and registered at the sub-registrar’s office, with both parties’ papers verified in advance.',
        meta: '1 day',
      },
      {
        bn: 'নামজারি',
        en: 'Mutation',
        body: 'Mutation filed at the AC (Land) office and followed until the new khatian is issued.',
        meta: '45–60 days',
      },
      {
        bn: 'খাজনা ও নকল',
        en: 'Tax & copy',
        body: 'Land tax brought current and the certified copy collected and handed over.',
        meta: 'Recurring, yearly',
      },
    ],
  },

  pricing: {
    eyebrow: 'Pricing · টাকা',
    title: 'Priced against one file, not one seat.',
    lede:
      'A single registration carries ৳25,000–৳35,000 of chamber charges. The software costs a fraction of one file a month.',
    perMonth: ' /month',
    custom: 'Custom',
    plans: [
      {
        name: 'Chamber',
        bn: 'চেম্বার',
        price: 2500,
        who: 'One দলিল লেখক working alone.',
        points: [
          '2 users, 25 files a month',
          'Cost sheets and PDF quotations',
          'Buyer and seller checklists',
          'Thana-wise source tax slabs',
        ],
        cta: 'Start free for 30 days',
      },
      {
        name: 'Consultancy',
        bn: 'কনসালটেন্সি',
        price: 7500,
        feature: true,
        who: 'A firm with assistants, running files in parallel.',
        points: [
          '10 users, unlimited files',
          'Everything in Chamber',
          'Case pipeline with ageing alerts',
          'Client portal and Bangla SMS updates',
          'Pay-order register by bank and branch',
          'Mutation and khajna tracking',
        ],
        cta: 'Book a demo',
      },
      {
        name: 'Project',
        bn: 'প্রজেক্ট',
        price: null,
        who: 'Housing developers registering plots at volume.',
        points: [
          'Unlimited users and projects',
          'Bulk plot registration by mouza',
          'Project-wise cost and handover reports',
          'API into your sales system',
          'Named support and onboarding',
        ],
        cta: 'Talk to us',
      },
    ],
  },

  close: {
    eyebrow: 'Bring one file',
    title: 'Show us your next deed. We’ll build the sheet on the call.',
    body:
      'Thirty minutes, your own mouza and rate. You leave with a finished quotation you can send that afternoon — whether or not you take the software.',
    ctaPrimary: 'Book a demo',
    ctaSecondary: 'Call the chamber',
  },

  footer: {
    disclaimerTitle: 'On the rates.',
    disclaimer:
      'Percentages shown follow the standard schedule for a সাফ কবলা transfer; source tax under §125 of the Income Tax Act 2023 is slab-based and varies by thana and land class. Rates are configurable per office and should be confirmed against your sub-registrar before a quotation is issued. Figures on this page are illustrative, not tax advice.',
  },

  auth: {
    eyebrow: 'Chamber sign-in',
    title: 'Sign in to your chamber',
    sub: 'Your files, cost sheets and the client portal, in one place.',
    email: 'Email',
    password: 'Password',
    show: 'SHOW',
    hide: 'HIDE',
    remember: 'Keep me signed in',
    submit: 'Sign in',
    working: 'Signing in…',
    demoLabel: 'Demo account',
    demoFill: 'fill it in',
    demoNote: 'This build has no server — the session lives in your browser only.',
    back: '← Back to the site',
    errors: {
      required: 'Enter your email and password.',
      email: 'That email address does not look right.',
      short: 'The password is at least 6 characters.',
      creds: 'Wrong email or password. Use the demo account below.',
    },
  },

  dash: {
    eyebrow: 'Chamber desk',
    greet: 'Welcome back, ',
    sub: 'The sheet below is live. Change a number and every line recalculates — the same view your client gets on their portal.',
    signOut: 'Sign out',
    stats: {
      files: { k: 'Open files', d: 'across 4 mouzas' },
      quotes: { k: 'Quotations sent', d: 'this month' },
      govt: { k: 'Collected for government', d: 'pay-orders this month' },
      ours: { k: 'Chamber charges', d: 'billed this month' },
    },
    filesPanel: 'Recent files',
    sheetPanel: 'Cost sheet · খরচের হিসাব',
    demoData: 'Demo data — nothing on this page is stored on a server.',
    deeds: { safkabala: 'সাফ কবলা', heba: 'হেবা', danpatra: 'দানপত্র', bondok: 'বন্ধক' },
    stageNames: ['Drafting', 'Execution', 'Mutation', 'Tax & copy'],
  },
}

const bn = {
  langName: 'বাংলা',

  a11y: {
    skip: 'মূল অংশে যান',
    theme: 'রঙের ধরন',
    language: 'ভাষা',
    numerals: 'সংখ্যার ধরন',
    light: 'দিনের আলো',
    dark: 'রাতের আঁধার',
    account: 'অ্যাকাউন্ট মেনু',
  },

  brand: { name: 'দলিলখানা', bn: 'The Deed House', city: 'ঢাকা, বাংলাদেশ' },

  nav: {
    problem: 'হিসাব কেন',
    modules: 'মডিউল',
    pipeline: 'ধাপ',
    pricing: 'মূল্য',
    demo: 'ডেমো বুক করুন',
    dashboard: 'ড্যাশবোর্ড',
    signIn: 'লগ ইন',
    signOut: 'লগ আউট',
    backToSite: 'সাইটে ফিরুন',
  },

  hero: {
    eyebrow: 'বাংলাদেশের জমি রেজিস্ট্রেশন সফটওয়্যার · ',
    titleA: 'প্রতিটি দলিল শুরু হয় এমন এক হিসাব দিয়ে, যা ক্লায়েন্ট ',
    titleEm: 'বিশ্বাস করেন না',
    titleB: '।',
    lede:
      'দলিলখানা রেজিস্ট্রেশনের হিসাব — উৎসে কর, স্ট্যাম্প ডিউটি, স্থানীয় সরকার কর, রেজিস্ট্রেশন ফি — এমন খাতওয়ারি হিসাবে সাজায়, যা আপনার ক্লায়েন্ট ত্রিশ সেকেন্ডে পড়ে ফেলেন। এরপর অবিকল নকল হাতে পাওয়া পর্যন্ত ফাইলটি ট্র্যাক করে।',
    ctaPrimary: 'ডেমো বুক করুন',
    ctaSecondary: 'মডিউলগুলো দেখুন',
    note:
      'দলিল লেখক চেম্বার, ভূমি পরামর্শক প্রতিষ্ঠান ও হাউজিং প্রকল্পের রেজিস্ট্রেশন ডেস্কের জন্য তৈরি। হিসাবটি চালিয়ে দেখুন — এটি ছবি নয়, চলমান পণ্য।',
  },

  sheet: {
    title: 'রেজিস্ট্রেশন খরচের হিসাব',
    titleBn: '',
    fields: {
      land: 'জমি',
      landUnit: 'শতাংশ',
      rate: 'মৌজা রেট',
      rateUnit: '/অযুতাংশ',
      src: 'উৎসে কর',
      srcUnit: '/শতাংশ',
    },
    groups: {
      value: 'ভূমির মূল্য',
      govt: 'সরকারি খাতে পে-অর্ডার',
      ours: 'চেম্বারের খরচ',
    },
    rows: {
      value: 'জমির পরিমাণ × মৌজা রেট',
      src: 'উৎসে কর, §১২৫',
      loc: 'স্থানীয় সরকার কর',
      stamp: 'স্ট্যাম্প ডিউটি',
      reg: 'রেজিস্ট্রেশন ফি',
      copy: 'অবিকল নকল',
      office: 'অফিস খরচ',
      pkg: 'স্ট্যাম্প, কার্তুজ, কোর্ট ফি, কম্পোজ, লেখক',
    },
    rateLabels: { copy: '১ কপি', pkg: 'প্যাকেজ', perShotangsho: '/শতাংশ' },
    total: 'সর্বমোট',
    footA: ' — এই হিসাবের এতটাই সরকারি কর, যার উপর আপনার কোনো নিয়ন্ত্রণ নেই। চেম্বারের অংশ ',
    footB: ' — আর ক্লায়েন্ট স্পষ্ট দেখতে পান কোনটি কী।',
  },

  problem: {
    eyebrow: 'হিসাবই ক্লায়েন্ট ঠিক করে দেয়',
    title: 'দাম দিয়ে জমির ক্লায়েন্ট জেতা যায় না। হিসাব দিয়ে যায়।',
    lede:
      'রেজিস্ট্রেশন বিলের নব্বই শতাংশের বেশি সরকারি কর, যা চেম্বার কখনো ছোঁয় না। ক্লায়েন্ট আপনার ফি যাচাই করতে পারেন না — তাই তিনি আপনার হিসাব যাচাই করেন। ফি নিয়ে কথা ওঠার আগেই তিনটি জিনিস কাজটি হাতছাড়া করে।',
    items: [
      {
        tag: '০১ · গোল অঙ্ক',
        title: 'গোল সংখ্যা ধরা পড়ে যায়',
        body:
          'হাতে লেখা কোটেশনে প্রতিটি লাইন গুছিয়ে গোল করা হয়। যে ক্লায়েন্ট শতকরা হার মিলিয়ে দেখেন, তিনি ফারাকটি ধরে ফেলেন — আর সেই ফারাকটিই আপনার সম্পর্কে মনে রাখেন।',
      },
      {
        tag: '০২ · থোক অঙ্ক',
        title: 'একটি “প্যাকেজ” লাইনই বাকিটা নষ্ট করে',
        body:
          'যে হিসাবে সোনালী ব্যাংক, শাখা আর সঠিক হার চার লাইনে লেখা থাকে, অথচ আটটি খাত একটি অঙ্কের আড়ালে চাপা পড়ে — সেটি শেষ সারিতেই তার বিশ্বাসযোগ্যতা হারায়।',
        fig: 'স্ট্যাম্প · কার্তুজ · হলফ · নোটিশ · কোর্ট ফি · কমিশন · কম্পোজ · যাতায়াত',
      },
      {
        tag: '০৩ · পরের নীরবতা',
        title: 'অফিসে অফিসে ফাইল চুপ হয়ে যায়',
        body:
          'রেজিস্ট্রেশন কেবল শুরু। এসি (ল্যান্ড) অফিসে নামজারিতে আরও ৪৫–৬০ দিন লাগে, আর সেই নীরবতাতেই চেম্বার পরের কাজটি হারায়।',
        fig: 'সাব-রেজিস্ট্রি → এসি ল্যান্ড → ভূমি অফিস',
      },
    ],
  },

  modules: {
    eyebrow: 'চেম্বার যার উপর চলে',
    title: 'চারটি মডিউল, একটি ফাইল।',
    lede:
      'প্রথম ফোন থেকে হাতে দলিল পাওয়া পর্যন্ত প্রতিটি ক্লায়েন্ট একটিই রেকর্ড — কোটেশন, কাগজ, ধাপ ও নকল।',
    items: [
      {
        bn: 'খরচের হিসাব',
        title: 'তাৎক্ষণিক খরচের হিসাব',
        body:
          'মৌজা রেট দিন, খাতওয়ারি হিসাব নিন। থানাভিত্তিক উৎসে করের স্ল্যাব সংরক্ষিত থাকে, তাই §১২৫ কখনো অনুমানে চলে না।',
        points: [
          'প্রতিটি লাইনে তার নিজের হার দেখা যায়',
          'বাংলা বা ইংরেজি সংখ্যা, এক ক্লিকে',
          'নিজস্ব লোগোসহ পিডিএফ কোটেশন',
        ],
      },
      {
        bn: 'কাগজপত্র',
        title: 'কাগজপত্রের চেকলিস্ট',
        body:
          'দলিলের ধরন অনুযায়ী ক্রেতা ও দাতার তালিকা নিজে থেকেই তৈরি হয়। যা মনে আছে তার নয়, যা বাকি আছে তার পেছনে ছোটেন।',
        points: [
          'এনআইডি, টিআইএন রিটার্ন, ছবি — দুই পক্ষেরই',
          'মূল দলিল, নামজারি, খাজনা রশিদ',
          'কাগজ দেরি হলে নিজে থেকেই তাগাদা',
        ],
      },
      {
        bn: 'ফাইল ট্র্যাকিং',
        title: 'ফাইলের অগ্রগতি',
        body:
          'কোন ফাইল কোথায় আছে, পুরো চেম্বার দেখতে পায় — পে-অর্ডার ইস্যু, দলিল সম্পাদন, নামজারি দাখিল।',
        points: [
          'ব্যাংক ও শাখাভিত্তিক পে-অর্ডার রেজিস্টার',
          'আটকে থাকা মামলায় সময়ভিত্তিক সতর্কতা',
          'লেখক ও সহকারীর মধ্যে দায়িত্ব বণ্টন',
        ],
      },
      {
        bn: 'ক্লায়েন্ট পোর্টাল',
        title: 'ক্লায়েন্টের নিজের পর্দা',
        body:
          'আপনি যে হিসাব পাঠিয়েছেন আর আপনি যে ধাপ দেখছেন, ক্লায়েন্টও ঠিক তাই দেখেন। প্যাকেজ লাইন নিয়ে আর ফোন আসে না।',
        points: [
          'শেয়ারযোগ্য লিংক, কিছু ইনস্টল করতে হয় না',
          'বাংলায় এসএমএসে ধাপের খবর',
          'অবিকল নকল পোর্টালেই পৌঁছে যায়',
        ],
      },
    ],
  },

  pipeline: {
    eyebrow: 'রেজিস্ট্রেশনের ধারাবাহিকতা',
    title: 'চারটি ধাপ, আর প্রতিটিতেই চেম্বারের আয়।',
    lede:
      'বেশিরভাগ সফটওয়্যার সাব-রেজিস্ট্রারের দরজাতেই থেমে যায়। আয় থামে না — নামজারি, খাজনা ও অবিকল নকল আলাদা কাজ, আর সেগুলো একই ফাইলেই থাকা উচিত।',
    stages: [
      {
        bn: 'দলিল সম্পাদন',
        en: 'Drafting',
        body: 'দলিল খসড়া, ক্লায়েন্টের অনুমোদনসহ খরচের হিসাব, রেজিস্ট্রারের শাখায় পে-অর্ডার।',
        meta: '৩–৭ দিন',
      },
      {
        bn: 'রেজিস্ট্রেশন',
        en: 'Execution',
        body: 'দুই পক্ষের কাগজ আগেই যাচাই করে সাব-রেজিস্ট্রি অফিসে সম্পাদন ও রেজিস্ট্রেশন।',
        meta: '১ দিন',
      },
      {
        bn: 'নামজারি',
        en: 'Mutation',
        body: 'এসি (ল্যান্ড) অফিসে নামজারি দাখিল এবং নতুন খতিয়ান ইস্যু হওয়া পর্যন্ত অনুসরণ।',
        meta: '৪৫–৬০ দিন',
      },
      {
        bn: 'খাজনা ও নকল',
        en: 'Tax & copy',
        body: 'খাজনা হালনাগাদ করা এবং অবিকল নকল তুলে ক্লায়েন্টের হাতে পৌঁছে দেওয়া।',
        meta: 'প্রতি বছর',
      },
    ],
  },

  pricing: {
    eyebrow: 'মূল্য · টাকা',
    title: 'দাম একটি সিটের নয়, একটি ফাইলের হিসাবে।',
    lede:
      'একটি রেজিস্ট্রেশনেই চেম্বারের খরচ ৳২৫,০০০–৳৩৫,০০০। সফটওয়্যারের মাসিক খরচ তার একটি ভগ্নাংশ।',
    perMonth: ' /মাস',
    custom: 'আলোচনাসাপেক্ষ',
    plans: [
      {
        name: 'চেম্বার',
        bn: 'Chamber',
        price: 2500,
        who: 'একজন দলিল লেখক, একাই কাজ করেন।',
        points: [
          '২ জন ব্যবহারকারী, মাসে ২৫টি ফাইল',
          'খরচের হিসাব ও পিডিএফ কোটেশন',
          'ক্রেতা ও দাতার চেকলিস্ট',
          'থানাভিত্তিক উৎসে করের স্ল্যাব',
        ],
        cta: '৩০ দিন বিনামূল্যে শুরু করুন',
      },
      {
        name: 'কনসালটেন্সি',
        bn: 'Consultancy',
        price: 7500,
        feature: true,
        who: 'সহকারীসহ প্রতিষ্ঠান, একসাথে অনেক ফাইল চলে।',
        points: [
          '১০ জন ব্যবহারকারী, সীমাহীন ফাইল',
          'চেম্বারের সবকিছু',
          'সময়ভিত্তিক সতর্কতাসহ ফাইল ট্র্যাকিং',
          'ক্লায়েন্ট পোর্টাল ও বাংলা এসএমএস',
          'ব্যাংক ও শাখাভিত্তিক পে-অর্ডার রেজিস্টার',
          'নামজারি ও খাজনা ট্র্যাকিং',
        ],
        cta: 'ডেমো বুক করুন',
      },
      {
        name: 'প্রজেক্ট',
        bn: 'Project',
        price: null,
        who: 'বড় পরিসরে প্লট রেজিস্ট্রেশন করা হাউজিং ডেভেলপার।',
        points: [
          'সীমাহীন ব্যবহারকারী ও প্রকল্প',
          'মৌজাভিত্তিক একসাথে প্লট রেজিস্ট্রেশন',
          'প্রকল্পভিত্তিক খরচ ও হস্তান্তর রিপোর্ট',
          'আপনার সেলস সিস্টেমের সাথে এপিআই',
          'নির্দিষ্ট সাপোর্ট ও অনবোর্ডিং',
        ],
        cta: 'কথা বলুন',
      },
    ],
  },

  close: {
    eyebrow: 'একটি ফাইল নিয়ে আসুন',
    title: 'আপনার পরের দলিলটি দেখান। কলেই হিসাবটি বানিয়ে দেব।',
    body:
      'ত্রিশ মিনিট, আপনার নিজের মৌজা ও রেট। সেই বিকেলেই পাঠানোর মতো একটি সম্পূর্ণ কোটেশন নিয়ে ফিরবেন — সফটওয়্যার নিন বা না নিন।',
    ctaPrimary: 'ডেমো বুক করুন',
    ctaSecondary: 'চেম্বারে ফোন করুন',
  },

  footer: {
    disclaimerTitle: 'হার প্রসঙ্গে।',
    disclaimer:
      'এখানে দেখানো শতকরা হার সাফ কবলা হস্তান্তরের প্রচলিত তফসিল অনুসারে; আয়কর আইন ২০২৩-এর §১২৫ অনুযায়ী উৎসে কর স্ল্যাবভিত্তিক এবং থানা ও জমির শ্রেণিভেদে ভিন্ন হয়। প্রতিটি অফিসের জন্য হার নির্ধারণযোগ্য, এবং কোটেশন দেওয়ার আগে আপনার সাব-রেজিস্ট্রারের সাথে মিলিয়ে নেওয়া উচিত। এই পাতার সংখ্যাগুলো উদাহরণমাত্র, কর পরামর্শ নয়।',
  },

  auth: {
    eyebrow: 'চেম্বারে লগ ইন',
    title: 'আপনার চেম্বারে লগ ইন করুন',
    sub: 'আপনার ফাইল, খরচের হিসাব আর ক্লায়েন্ট পোর্টাল — এক জায়গায়।',
    email: 'ইমেইল',
    password: 'পাসওয়ার্ড',
    show: 'দেখান',
    hide: 'লুকান',
    remember: 'লগ ইন থাকা অবস্থায় রাখুন',
    submit: 'লগ ইন',
    working: 'লগ ইন হচ্ছে…',
    demoLabel: 'ডেমো অ্যাকাউন্ট',
    demoFill: 'বসিয়ে দিন',
    demoNote: 'এই সংস্করণে কোনো সার্ভার নেই — সেশনটি কেবল আপনার ব্রাউজারেই থাকে।',
    back: '← সাইটে ফিরুন',
    errors: {
      required: 'ইমেইল ও পাসওয়ার্ড দিন।',
      email: 'ইমেইল ঠিকানাটি সঠিক মনে হচ্ছে না।',
      short: 'পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।',
      creds: 'ইমেইল বা পাসওয়ার্ড মিলছে না। নিচের ডেমো অ্যাকাউন্টটি ব্যবহার করুন।',
    },
  },

  dash: {
    eyebrow: 'চেম্বার ডেস্ক',
    greet: 'স্বাগতম, ',
    sub: 'নিচের হিসাবটি চলমান। একটি সংখ্যা বদলান, প্রতিটি লাইন নতুন করে হিসাব হবে — ক্লায়েন্ট তার পোর্টালে ঠিক এটিই দেখেন।',
    signOut: 'লগ আউট',
    stats: {
      files: { k: 'চলমান ফাইল', d: '৪টি মৌজা জুড়ে' },
      quotes: { k: 'পাঠানো কোটেশন', d: 'এই মাসে' },
      govt: { k: 'সরকারি খাতে জমা', d: 'এই মাসের পে-অর্ডার' },
      ours: { k: 'চেম্বারের খরচ', d: 'এই মাসে বিল করা' },
    },
    filesPanel: 'সাম্প্রতিক ফাইল',
    sheetPanel: 'খরচের হিসাব',
    demoData: 'ডেমো তথ্য — এই পাতার কিছুই সার্ভারে সংরক্ষিত হয় না।',
    deeds: { safkabala: 'সাফ কবলা', heba: 'হেবা', danpatra: 'দানপত্র', bondok: 'বন্ধক' },
    stageNames: ['দলিল সম্পাদন', 'রেজিস্ট্রেশন', 'নামজারি', 'খাজনা ও নকল'],
  },
}

export const translations = {
  en: { ...en, app: appEn },
  bn: { ...bn, app: appBn },
}
