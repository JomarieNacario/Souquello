import { MoroccanCity } from '../types';

export const MOROCCAN_CITIES: MoroccanCity[] = [
  { id: 'casa', nameFr: 'Casablanca (الدار البيضاء)', nameAr: 'الدار البيضاء', region: 'Grand Casablanca', deliveryHours: '24 heures (Livraison Express)', shippingFee: 0, codAvailable: true },
  { id: 'rabat', nameFr: 'Rabat - Salé - Témara (الرباط)', nameAr: 'الرباط', region: 'Rabat-Salé-Kénitra', deliveryHours: '24 heures', shippingFee: 0, codAvailable: true },
  { id: 'marrakech', nameFr: 'Marrakech (مراكش)', nameAr: 'مراكش', region: 'Marrakech-Safi', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'tanger', nameFr: 'Tanger (طنجة)', nameAr: 'طنجة', region: 'Tanger-Tétouan-Al Hoceïma', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'fes', nameFr: 'Fès (فاس)', nameAr: 'فاس', region: 'Fès-Meknès', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'agadir', nameFr: 'Agadir (أكادير)', nameAr: 'أكادير', region: 'Souss-Massa', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'meknes', nameFr: 'Meknès (مكناس)', nameAr: 'مكناس', region: 'Fès-Meknès', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'oujda', nameFr: 'Oujda (وجدة)', nameAr: 'وجدة', region: 'Oriental', deliveryHours: '48 heures', shippingFee: 0, codAvailable: true },
  { id: 'kenitra', nameFr: 'Kénitra (القنيطرة)', nameAr: 'القنيطرة', region: 'Rabat-Salé-Kénitra', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'tetouan', nameFr: 'Tétouan (تطوان)', nameAr: 'تطوان', region: 'Tanger-Tétouan-Al Hoceïma', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'el-jadida', nameFr: 'El Jadida (الجديدة)', nameAr: 'الجديدة', region: 'Casablanca-Settat', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'mohammedia', nameFr: 'Mohammedia (المحمدية)', nameAr: 'المحمدية', region: 'Grand Casablanca', deliveryHours: '24 heures', shippingFee: 0, codAvailable: true },
  { id: 'nador', nameFr: 'Nador (الناظور)', nameAr: 'الناظور', region: 'Oriental', deliveryHours: '48 heures', shippingFee: 0, codAvailable: true },
  { id: 'safi', nameFr: 'Safi (آسفي)', nameAr: 'آسفي', region: 'Marrakech-Safi', deliveryHours: '24-48 heures', shippingFee: 0, codAvailable: true },
  { id: 'beni-mellal', nameFr: 'Béni Mellal (بني ملال)', nameAr: 'بني ملال', region: 'Béni Mellal-Khénifra', deliveryHours: '48 heures', shippingFee: 0, codAvailable: true },
  { id: 'laayoune', nameFr: 'Laâyoune (العيون)', nameAr: 'العيون', region: 'Laâyoune-Sakia El Hamra', deliveryHours: '48-72 heures', shippingFee: 0, codAvailable: true },
  { id: 'autre', nameFr: 'Autre Ville / Village au Maroc (مدينة أخرى)', nameAr: 'مدينة أخرى', region: 'Maroc', deliveryHours: '48-72 heures', shippingFee: 0, codAvailable: true },
];

export function validateMoroccanPhone(phone: string): boolean {
  // Cleans spaces, dashes, +212, 00212
  const cleaned = phone.replace(/[\s\-\(\)\.]/g, '');
  // Matches Moroccan mobile numbers: 06..., 07..., +2126..., +2127..., 05...
  const regex = /^(?:(?:\+|00)212|0)[567]\d{8}$/;
  return regex.test(cleaned);
}

export function formatMoroccanPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('212')) {
    const local = '0' + digits.slice(3);
    return local.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
  }
  return digits.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
}

export const LIVE_MOROCCAN_PURCHASES = [
  { name: 'Fatima-Zahra', city: 'Casablanca (Maârif)', bagColor: 'Noir Ébène', timeAgo: 'Il y a 2 minutes' },
  { name: 'Kenza B.', city: 'Rabat (Agdal)', bagColor: 'Camel Vintage', timeAgo: 'Il y a 5 minutes' },
  { name: 'Salma El M.', city: 'Marrakech (Guéliz)', bagColor: 'Bordeaux Royal', timeAgo: 'Il y a 11 minutes' },
  { name: 'Meryem K.', city: 'Tanger (Malabata)', bagColor: 'Vert Émeraude', timeAgo: 'Il y a 18 minutes' },
  { name: 'Nisrine T.', city: 'Fès (Ville Nouvelle)', bagColor: 'Camel Vintage', timeAgo: 'Il y a 24 minutes' },
  { name: 'Hajar D.', city: 'Agadir (Centre)', bagColor: 'Noir Ébène', timeAgo: 'Il y a 32 minutes' },
];
