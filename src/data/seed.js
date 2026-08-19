/**
 * The demo chamber. Everything here is fiction, but it is shaped exactly like a
 * real Keraniganj practice: a handful of mouzas, thana-wise §125 slabs, and
 * files spread across all four stages so every screen has something to show.
 */

export const DOC_KEYS = [
  'nid',
  'photo',
  'tin',
  'mulDolil',
  'bia',
  'khatian',
  'khajna',
  'namjari',
  'dcr',
  'warish',
  'noc',
  'boyanama',
]

/** Deed types, each with the ক্রেতা / দাতা paper list it implies. */
export const DEED_TYPES = [
  {
    key: 'safkabala',
    buyer: ['nid', 'photo', 'tin'],
    seller: ['nid', 'photo', 'tin', 'mulDolil', 'bia', 'khatian', 'khajna', 'namjari', 'dcr'],
  },
  {
    key: 'heba',
    buyer: ['nid', 'photo'],
    seller: ['nid', 'photo', 'mulDolil', 'khatian', 'khajna', 'namjari', 'warish'],
  },
  {
    key: 'danpatra',
    buyer: ['nid', 'photo'],
    seller: ['nid', 'photo', 'mulDolil', 'khatian', 'khajna', 'namjari'],
  },
  {
    key: 'bondok',
    buyer: ['nid', 'photo', 'tin', 'noc'],
    seller: ['nid', 'photo', 'tin', 'mulDolil', 'khatian', 'khajna', 'namjari'],
  },
]

export const seedSettings = {
  chamber: { name: 'Islam & Sons', nameBn: 'ইসলাম অ্যান্ড সন্স', area: 'কেরানীগঞ্জ, ঢাকা' },
  /* taka per অযুতাংশ */
  mouzas: [
    { id: 'm1', name: 'শুভাঢ্যা', thana: 'কেরানীগঞ্জ', rate: 1310 },
    { id: 'm2', name: 'জিনজিরা', thana: 'কেরানীগঞ্জ', rate: 1480 },
    { id: 'm3', name: 'কালিন্দী', thana: 'কেরানীগঞ্জ', rate: 1195 },
    { id: 'm4', name: 'তেঘরিয়া', thana: 'কেরানীগঞ্জ', rate: 980 },
    { id: 'm5', name: 'আমিন বাজার', thana: 'সাভার', rate: 1640 },
    { id: 'm6', name: 'বাস্তা', thana: 'ধামরাই', rate: 720 },
  ],
  /* §125 source tax, taka per শতাংশ, by thana and land class */
  slabs: [
    { id: 's1', thana: 'কেরানীগঞ্জ', klass: 'commercial', rate: 120000 },
    { id: 's2', thana: 'কেরানীগঞ্জ', klass: 'residential', rate: 85000 },
    { id: 's3', thana: 'কেরানীগঞ্জ', klass: 'agri', rate: 42000 },
    { id: 's4', thana: 'সাভার', klass: 'residential', rate: 96000 },
    { id: 's5', thana: 'সাভার', klass: 'agri', rate: 48000 },
    { id: 's6', thana: 'ধামরাই', klass: 'agri', rate: 31000 },
  ],
  /* statutory percentages of the land value */
  rates: { local: 2, stamp: 1.5, reg: 1 },
  /* what the chamber itself bills — its own itemised lines, not three fixed slots */
  charges: [
    { id: 'ch1', name: 'অবিকল নকল', note: '১ কপি', amount: 3000 },
    { id: 'ch2', name: 'অফিস খরচ', note: '', amount: 5000 },
    { id: 'ch3', name: 'স্ট্যাম্প, কার্তুজ, কোর্ট ফি, কম্পোজ, লেখক', note: 'প্যাকেজ', amount: 25000 },
  ],
  offices: ['কেরানীগঞ্জ সাব-রেজিস্ট্রি', 'সাভার সাব-রেজিস্ট্রি', 'ধামরাই সাব-রেজিস্ট্রি'],
  banks: ['সোনালী ব্যাংক', 'জনতা ব্যাংক', 'অগ্রণী ব্যাংক', 'রূপালী ব্যাংক'],
}

export const seedClients = [
  {
    id: 'c1',
    name: 'মোঃ শাহাদাত হোসেন',
    phone: '01711-204588',
    nid: '1994 8823 004512',
    tin: '412 883 907 421',
    address: 'শুভাঢ্যা, কেরানীগঞ্জ, ঢাকা',
    role: 'buyer',
    note: 'প্রথম ক্রয়, নগদে পরিশোধ',
    createdAt: '2026-06-18',
  },
  {
    id: 'c2',
    name: 'রেহানা পারভীন',
    phone: '01812-771903',
    nid: '1988 4410 771290',
    tin: '',
    address: 'জিনজিরা, কেরানীগঞ্জ, ঢাকা',
    role: 'both',
    note: 'ভাইয়ের কাছ থেকে হেবা',
    createdAt: '2026-06-30',
  },
  {
    id: 'c3',
    name: 'আব্দুল করিম মিয়া',
    phone: '01911-338217',
    nid: '1976 2290 118834',
    tin: '883 217 445 002',
    address: 'কালিন্দী, কেরানীগঞ্জ, ঢাকা',
    role: 'seller',
    note: 'পৈতৃক সম্পত্তি, ওয়ারিশ ৪ জন',
    createdAt: '2026-05-11',
  },
  {
    id: 'c4',
    name: 'তানভীর আহমেদ',
    phone: '01677-908123',
    nid: '1999 7712 550034',
    tin: '221 004 887 110',
    address: 'তেঘরিয়া, কেরানীগঞ্জ, ঢাকা',
    role: 'buyer',
    note: '',
    createdAt: '2026-05-29',
  },
  {
    id: 'c5',
    name: 'সুলতানা রাজিয়া',
    phone: '01521-440976',
    nid: '1991 5530 220987',
    tin: '774 118 220 331',
    address: 'আগানগর, কেরানীগঞ্জ, ঢাকা',
    role: 'both',
    note: 'ব্যাংক বন্ধকের জন্য',
    createdAt: '2026-04-02',
  },
  {
    id: 'c6',
    name: 'হাজী নুরুল আমিন',
    phone: '01718-556201',
    nid: '1965 1102 883440',
    tin: '990 221 447 883',
    address: 'আমিন বাজার, সাভার, ঢাকা',
    role: 'seller',
    note: 'প্রকল্পে ৯টি প্লট',
    createdAt: '2026-03-21',
  },
]

/** stage 1 প্রস্তুতি · 2 রেজিস্ট্রেশন · 3 নামজারি · 4 খাজনা ও নকল */
export const seedFiles = [
  {
    id: 'f1',
    code: 'DH-2412',
    clientId: 'c1',
    counterparty: 'আব্দুল করিম মিয়া',
    deedType: 'safkabala',
    land: { mouza: 'শুভাঢ্যা', thana: 'কেরানীগঞ্জ', klass: 'residential', khatian: '৪৪২', dag: '১১০৭', shotangsho: 9 },
    docs: { 'buyer.nid': true, 'buyer.photo': true, 'buyer.tin': true, 'seller.nid': true, 'seller.photo': true, 'seller.tin': false, 'seller.mulDolil': true, 'seller.bia': false, 'seller.khatian': true, 'seller.khajna': false, 'seller.namjari': true, 'seller.dcr': false },
    stage: 1,
    stageSince: '2026-08-12',
    registration: { office: 'কেরানীগঞ্জ সাব-রেজিস্ট্রি', payOrders: [], executedOn: '', deedNo: '' },
    mutation: { lodgedOn: '', caseNo: '', khatianNo: '', completedOn: '' },
    copy: { collectedOn: '', handedOn: '' },
    createdAt: '2026-08-12',
  },
  {
    id: 'f2',
    code: 'DH-2411',
    clientId: 'c2',
    counterparty: 'মোঃ ইদ্রিস আলী',
    deedType: 'heba',
    land: { mouza: 'জিনজিরা', thana: 'কেরানীগঞ্জ', klass: 'residential', khatian: '১৯৮', dag: '৭৭২', shotangsho: 3.5 },
    docs: { 'buyer.nid': true, 'buyer.photo': true, 'seller.nid': true, 'seller.photo': true, 'seller.mulDolil': true, 'seller.khatian': true, 'seller.khajna': true, 'seller.namjari': true, 'seller.warish': true },
    stage: 2,
    stageSince: '2026-08-09',
    registration: {
      office: 'কেরানীগঞ্জ সাব-রেজিস্ট্রি',
      payOrders: [
        { id: 'p1', bank: 'সোনালী ব্যাংক', branch: 'কেরানীগঞ্জ', no: 'PO-889201', amount: 297500, purpose: 'src' },
        { id: 'p2', bank: 'সোনালী ব্যাংক', branch: 'কেরানীগঞ্জ', no: 'PO-889202', amount: 10360, purpose: 'local' },
      ],
      executedOn: '',
      deedNo: '',
    },
    mutation: { lodgedOn: '', caseNo: '', khatianNo: '', completedOn: '' },
    copy: { collectedOn: '', handedOn: '' },
    createdAt: '2026-07-26',
  },
  {
    id: 'f3',
    code: 'DH-2409',
    clientId: 'c3',
    counterparty: 'ফরিদা ইয়াসমিন',
    deedType: 'safkabala',
    land: { mouza: 'কালিন্দী', thana: 'কেরানীগঞ্জ', klass: 'commercial', khatian: '৭০৩', dag: '২২১৪', shotangsho: 6 },
    docs: { 'buyer.nid': true, 'buyer.photo': true, 'buyer.tin': true, 'seller.nid': true, 'seller.photo': true, 'seller.tin': true, 'seller.mulDolil': true, 'seller.bia': true, 'seller.khatian': true, 'seller.khajna': true, 'seller.namjari': true, 'seller.dcr': true },
    stage: 3,
    stageSince: '2026-06-14',
    registration: {
      office: 'কেরানীগঞ্জ সাব-রেজিস্ট্রি',
      payOrders: [
        { id: 'p3', bank: 'জনতা ব্যাংক', branch: 'জিনজিরা', no: 'PO-771044', amount: 720000, purpose: 'src' },
        { id: 'p4', bank: 'জনতা ব্যাংক', branch: 'জিনজিরা', no: 'PO-771045', amount: 14340, purpose: 'local' },
        { id: 'p5', bank: 'জনতা ব্যাংক', branch: 'জিনজিরা', no: 'PO-771046', amount: 10755, purpose: 'stamp' },
      ],
      executedOn: '2026-06-14',
      deedNo: '৪৪২১/২০২৬',
    },
    mutation: { lodgedOn: '2026-06-22', caseNo: 'নামজারি-৮৮১/২৬', khatianNo: '', completedOn: '' },
    copy: { collectedOn: '', handedOn: '' },
    createdAt: '2026-05-11',
  },
  {
    id: 'f4',
    code: 'DH-2404',
    clientId: 'c4',
    counterparty: 'সালেহা বেগম',
    deedType: 'danpatra',
    land: { mouza: 'তেঘরিয়া', thana: 'কেরানীগঞ্জ', klass: 'agri', khatian: '৩১৫', dag: '৯০৪', shotangsho: 4 },
    docs: { 'buyer.nid': true, 'buyer.photo': true, 'seller.nid': true, 'seller.photo': true, 'seller.mulDolil': true, 'seller.khatian': true, 'seller.khajna': true, 'seller.namjari': true },
    stage: 4,
    stageSince: '2026-07-14',
    registration: {
      office: 'কেরানীগঞ্জ সাব-রেজিস্ট্রি',
      payOrders: [
        { id: 'p6', bank: 'অগ্রণী ব্যাংক', branch: 'কেরানীগঞ্জ', no: 'PO-220914', amount: 168000, purpose: 'src' },
      ],
      executedOn: '2026-05-02',
      deedNo: '৩১১৮/২০২৬',
    },
    mutation: { lodgedOn: '2026-05-10', caseNo: 'নামজারি-৬১২/২৬', khatianNo: '৯১১৪', completedOn: '2026-07-14' },
    copy: { collectedOn: '2026-07-20', handedOn: '' },
    createdAt: '2026-04-18',
  },
  {
    id: 'f5',
    code: 'DH-2398',
    clientId: 'c5',
    counterparty: 'ইসলামী ব্যাংক পিএলসি',
    deedType: 'bondok',
    land: { mouza: 'শুভাঢ্যা', thana: 'কেরানীগঞ্জ', klass: 'residential', khatian: '৫০২', dag: '১৩৩৯', shotangsho: 5 },
    docs: { 'buyer.nid': true, 'buyer.photo': true, 'buyer.tin': true, 'buyer.noc': false, 'seller.nid': true, 'seller.photo': true, 'seller.tin': true, 'seller.mulDolil': true, 'seller.khatian': true, 'seller.khajna': false, 'seller.namjari': true },
    stage: 2,
    stageSince: '2026-07-02',
    registration: {
      office: 'কেরানীগঞ্জ সাব-রেজিস্ট্রি',
      payOrders: [
        { id: 'p7', bank: 'রূপালী ব্যাংক', branch: 'আগানগর', no: 'PO-556102', amount: 425000, purpose: 'src' },
      ],
      executedOn: '',
      deedNo: '',
    },
    mutation: { lodgedOn: '', caseNo: '', khatianNo: '', completedOn: '' },
    copy: { collectedOn: '', handedOn: '' },
    createdAt: '2026-06-28',
  },
  {
    id: 'f6',
    code: 'DH-2390',
    clientId: 'c6',
    counterparty: 'গ্রীন ভ্যালী হাউজিং লিঃ',
    deedType: 'safkabala',
    land: { mouza: 'আমিন বাজার', thana: 'সাভার', klass: 'residential', khatian: '৮৮১', dag: '৩৩০২', shotangsho: 12.5 },
    docs: { 'buyer.nid': true, 'buyer.photo': true, 'buyer.tin': true, 'seller.nid': true, 'seller.photo': true, 'seller.tin': true, 'seller.mulDolil': true, 'seller.bia': true, 'seller.khatian': true, 'seller.khajna': true, 'seller.namjari': false, 'seller.dcr': false },
    stage: 1,
    stageSince: '2026-07-05',
    registration: { office: 'সাভার সাব-রেজিস্ট্রি', payOrders: [], executedOn: '', deedNo: '' },
    mutation: { lodgedOn: '', caseNo: '', khatianNo: '', completedOn: '' },
    copy: { collectedOn: '', handedOn: '' },
    createdAt: '2026-06-05',
  },
]

export const seedState = () => ({
  version: 3,
  settings: structuredClone(seedSettings),
  clients: structuredClone(seedClients),
  files: structuredClone(seedFiles),
})
