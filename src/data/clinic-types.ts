
export const CLINIC_TYPES = {
  dental: '치과', korean: '한의원', orthopedics: '정형외과', gynecology: '산부인과',
  ophthalmology: '안과', dermatology: '피부과', internal: '내과', pediatrics: '소아청소년과',
  ent: '이비인후과', family: '가정의학과', surgery: '외과', neurosurgery: '신경외과',
  neurology: '신경과', psychiatry: '정신건강의학과', urology: '비뇨의학과',
  plastic: '성형외과', rehabilitation: '재활의학과',
  general: '일반의원', hospital: '병원·종합병원', koreanHospital: '한방병원',
  nursing: '요양병원', other: '기타 병·의원',
} as const;
export type ClinicType = keyof typeof CLINIC_TYPES;
export function isClinicType(value: unknown): value is ClinicType {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(CLINIC_TYPES, value);
}
export function clinicTypeLabel(value: unknown): string {
  return isClinicType(value) ? CLINIC_TYPES[value] : value == null ? '치과' : '기타 병·의원';
}
export const isKoreanClinic = (type: ClinicType) => type === 'korean' || type === 'koreanHospital';
export const KOREAN_CATEGORIES: Record<string, string[]> = {
  '통증·근골격계': ['목·어깨 통증', '허리 통증', '관절 통증', '체형·자세 상담'],
  '교통사고 후 진료': ['교통사고 후 통증', '교통사고 후 불편 증상 상담'],
  '다이어트': ['체중 관리', '생활습관 상담'],
  '소화기': ['소화불량', '복부 불편감'],
  '여성·산후': ['여성 건강 상담', '산후 관리'],
  '소아·성장': ['소아 건강 상담', '성장 상담'],
  '기타': ['피로·건강 관리', '수면 상담'],
};
export const KOREAN_TREATMENTS = ['침', '뜸', '부항', '약침', '추나', '한약', '기타'];
export const KOREAN_FACILITIES = ['치료실', '개별 치료실', '추나실', '상담실', '탕전실', '운동·재활 공간', '수유실', '장애인시설'];
export const KOREAN_EQUIPMENT = ['전침기', '적외선 조사기', '추나 테이블', '탕전기', '기타 장비'];

const SPECIALTY_SUBJECTS: Record<Exclude<ClinicType, 'dental' | 'korean' | 'koreanHospital'>, string[]> = {
  orthopedics: ['척추 진료', '관절 진료', '골절·외상', '스포츠 손상', '재활 진료'],
  gynecology: ['여성 건강 검진', '임신·산전 관리', '분만', '산후 관리', '난임 상담', '갱년기 진료'],
  ophthalmology: ['시력 검사', '백내장', '녹내장', '망막 진료', '안구건조증', '시력교정', '소아 안과'],
  dermatology: ['피부질환', '여드름', '색소 진료', '흉터 진료', '탈모', '피부 미용'],
  internal: ['일반 내과', '소화기', '호흡기', '심혈관', '내분비·대사', '건강검진', '내시경'],
  pediatrics: ['영유아 검진', '예방접종', '소아 일반진료', '성장 상담', '알레르기 진료'],
  ent: ['귀·청력', '코·비염', '목·음성', '어지럼', '수면·코골이'],
  family: ['일반진료', '만성질환 관리', '건강검진', '예방접종', '건강 상담'],
  surgery: ['일반외과', '유방·갑상선', '대장·항문', '탈장', '외상·상처'],
  neurosurgery: ['척추 진료', '뇌혈관 진료', '말초신경 진료', '외상 진료'],
  neurology: ['두통', '어지럼', '기억력·인지', '뇌전증', '이상운동질환', '말초신경'],
  psychiatry: ['우울·불안', '수면', '주의력', '스트레스 상담', '소아청소년 정신건강'],
  urology: ['배뇨장애', '요로결석', '전립선', '비뇨기 감염', '남성 건강'],
  plastic: ['눈 성형', '코 성형', '안면 성형', '체형 성형', '재건', '흉터'],
  rehabilitation: ['근골격계 재활', '신경계 재활', '소아 재활', '스포츠 재활'],
  general: ['일반진료', '건강검진', '예방접종', '만성질환 관리'],
  hospital: ['외래 진료', '입원 진료', '수술', '건강검진', '응급 진료'],
  nursing: ['입원 진료', '만성질환 관리', '재활 진료'],
  other: [],
};
export function specialtyCategories(type: Exclude<ClinicType, 'dental'>): Record<string, string[]> {
  if (type === 'korean' || type === 'koreanHospital') return KOREAN_CATEGORIES;
  return { '진료 분야': SPECIALTY_SUBJECTS[type] };
}
export function specialtyEquipment(type: ClinicType): string[] {
  if (isKoreanClinic(type)) return KOREAN_EQUIPMENT;

  return ['기타 장비'];
}
export function specialtyFacilities(type: ClinicType): string[] {
  if (isKoreanClinic(type)) return KOREAN_FACILITIES;
  return ['진료실', '상담실', '검사실', '치료실', '수술실', '회복실', '입원실', '재활치료실', '수유실', '장애인시설'];
}
export function clinicNameExample(type: ClinicType = 'dental'): string {
  if (type === 'dental') return '예: OO치과의원';
  if (type === 'korean') return '예: OO한의원';
  if (type === 'koreanHospital') return '예: OO한방병원';
  if (type === 'hospital' || type === 'nursing') return '예: OO병원';
  if (type === 'other' || type === 'general') return '예: OO의원';
  return `예: OO${CLINIC_TYPES[type]}의원`;
}

export function doctorProfileExamples(type?: ClinicType): { education: string; career: string } {
  if (!type || type === 'other') return {
    education: '예: 졸업한 학교·학과, 대학원 학위',
    career: '예: 근무 병원·직함, 수련 경력, 보유 전문의 자격',
  };
  if (type === 'dental') return {
    education: '예: OO대학교 치과대학 졸업, OO대학교 대학원 치의학 석사',
    career: '예: OO치과병원 수련, OO과 전문의, 전) OO치과 부원장',
  };
  if (isKoreanClinic(type)) return {
    education: '예: OO대학교 한의과대학 졸업',
    career: '예: OO한방병원 근무, 전) OO한의원 원장',
  };
  const specialty = ['general', 'hospital', 'nursing'].includes(type) ? undefined : CLINIC_TYPES[type];
  return {
    education: '예: OO대학교 의과대학 졸업, OO대학교 대학원 의학 석사',
    career: specialty
      ? `예: OO병원 ${specialty} 수련, ${specialty} 전문의, 전) OO${specialty}의원 원장`
      : '예: OO병원 근무, 전) OO의원 원장, 보유 전문의 자격',
  };
}
