export type DeliveryZone = 1 | 2 | 3 | 4;

export interface WilayaInfo {
  code: string;
  nameFr: string;
  nameAr: string;
  zone: DeliveryZone;
  stopDeskFee: number;
  homeDeliveryFee: number;
}

const ZONE_FEES: Record<DeliveryZone, { stopDesk: number; home: number }> = {
  1: { stopDesk: 400, home: 600 }, // Alger & surrounding center
  2: { stopDesk: 450, home: 700 }, // Northern / coastal major hubs
  3: { stopDesk: 500, home: 800 }, // High Plateaus & interior
  4: { stopDesk: 600, home: 900 }, // Grand Sud
};

function w(code: string, nameFr: string, nameAr: string, zone: DeliveryZone): WilayaInfo {
  return {
    code,
    nameFr,
    nameAr,
    zone,
    stopDeskFee: ZONE_FEES[zone].stopDesk,
    homeDeliveryFee: ZONE_FEES[zone].home,
  };
}

export const ALGERIAN_WILAYAS: WilayaInfo[] = [
  w('01', 'Adrar', 'أدرار', 4),
  w('02', 'Chlef', 'الشلف', 2),
  w('03', 'Laghouat', 'الأغواط', 3),
  w('04', 'Oum El Bouaghi', 'أم البواقي', 3),
  w('05', 'Batna', 'باتنة', 2),
  w('06', 'Béjaïa', 'بجاية', 2),
  w('07', 'Biskra', 'بسكرة', 3),
  w('08', 'Béchar', 'بشار', 4),
  w('09', 'Blida', 'البليدة', 1),
  w('10', 'Bouira', 'البويرة', 2),
  w('11', 'Tamanrasset', 'تمنراست', 4),
  w('12', 'Tébessa', 'تبسة', 3),
  w('13', 'Tlemcen', 'تلمسان', 2),
  w('14', 'Tiaret', 'تيارت', 3),
  w('15', 'Tizi Ouzou', 'تيزي وزو', 2),
  w('16', 'Alger', 'الجزائر', 1),
  w('17', 'Djelfa', 'الجلفة', 3),
  w('18', 'Jijel', 'جيجل', 2),
  w('19', 'Sétif', 'سطيف', 2),
  w('20', 'Saïda', 'سعيدة', 3),
  w('21', 'Skikda', 'سكيكدة', 2),
  w('22', 'Sidi Bel Abbès', 'سيدي بلعباس', 2),
  w('23', 'Annaba', 'عنابة', 2),
  w('24', 'Guelma', 'قالمة', 3),
  w('25', 'Constantine', 'قسنطينة', 2),
  w('26', 'Médéa', 'المدية', 2),
  w('27', 'Mostaganem', 'مستغانم', 2),
  w('28', 'M’Sila', 'المسيلة', 3),
  w('29', 'Mascara', 'معسكر', 3),
  w('30', 'Ouargla', 'ورقلة', 4),
  w('31', 'Oran', 'وهران', 2),
  w('32', 'El Bayadh', 'البيض', 3),
  w('33', 'Illizi', 'إليزي', 4),
  w('34', 'Bordj Bou Arréridj', 'برج بوعريريج', 2),
  w('35', 'Boumerdès', 'بومرداس', 1),
  w('36', 'El Tarf', 'الطارف', 3),
  w('37', 'Tindouf', 'تندوف', 4),
  w('38', 'Tissemsilt', 'تيسمسيلت', 3),
  w('39', 'El Oued', 'الوادي', 3),
  w('40', 'Khenchela', 'خنشلة', 3),
  w('41', 'Souk Ahras', 'سوق أهراس', 3),
  w('42', 'Tipaza', 'تيبازة', 1),
  w('43', 'Mila', 'ميلة', 3),
  w('44', 'Aïn Defla', 'عين الدفلى', 2),
  w('45', 'Naâma', 'النعامة', 3),
  w('46', 'Aïn Témouchent', 'عين تموشنت', 2),
  w('47', 'Ghardaïa', 'غرداية', 4),
  w('48', 'Relizane', 'غليزان', 3),
  w('49', 'Timimoun', 'تيميمون', 4),
  w('50', 'Bordj Badji Mokhtar', 'برج باجي مختار', 4),
  w('51', 'Ouled Djellal', 'أولاد جلال', 3),
  w('52', 'Béni Abbès', 'بني عباس', 4),
  w('53', 'In Salah', 'عين صالح', 4),
  w('54', 'In Guezzam', 'عين قزام', 4),
  w('55', 'Touggourt', 'تقرت', 4),
  w('56', 'Djanet', 'جانت', 4),
  w('57', 'El M’Ghair', 'المغير', 3),
  w('58', 'El Meniaa', 'المنيعة', 4),
];

export function getWilayaByCode(code: string): WilayaInfo | undefined {
  return ALGERIAN_WILAYAS.find((item) => item.code === code);
}
