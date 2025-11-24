/**
 * 통화 코드에 따른 로케일 및 포맷 정보
 */
export const CURRENCY_CONFIG: Record<
  string,
  { locale: string; symbol: string; name: string }
> = {
  USD: { locale: 'en-US', symbol: '$', name: 'US Dollar' },
  KRW: { locale: 'ko-KR', symbol: '₩', name: '원' },
  EUR: { locale: 'de-DE', symbol: '€', name: 'Euro' },
  GBP: { locale: 'en-GB', symbol: '£', name: 'British Pound' },
  JPY: { locale: 'ja-JP', symbol: '¥', name: 'Japanese Yen' },
  CNY: { locale: 'zh-CN', symbol: '¥', name: 'Chinese Yuan' },
  AUD: { locale: 'en-AU', symbol: 'A$', name: 'Australian Dollar' },
  CAD: { locale: 'en-CA', symbol: 'C$', name: 'Canadian Dollar' },
  CHF: { locale: 'de-CH', symbol: 'CHF', name: 'Swiss Franc' },
  HKD: { locale: 'zh-HK', symbol: 'HK$', name: 'Hong Kong Dollar' },
  SGD: { locale: 'en-SG', symbol: 'S$', name: 'Singapore Dollar' },
  INR: { locale: 'en-IN', symbol: '₹', name: 'Indian Rupee' },
  BRL: { locale: 'pt-BR', symbol: 'R$', name: 'Brazilian Real' },
  MXN: { locale: 'es-MX', symbol: 'MX$', name: 'Mexican Peso' },
  THB: { locale: 'th-TH', symbol: '฿', name: 'Thai Baht' },
  VND: { locale: 'vi-VN', symbol: '₫', name: 'Vietnamese Dong' },
};

/**
 * 통화 코드로 포맷터 생성
 */
export const createCurrencyFormatter = (
  currencyCode?: string,
  options?: Intl.NumberFormatOptions
) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: code,
    maximumFractionDigits: 0,
    ...options,
  });
};

/**
 * 통화 코드로 숫자 포맷터 생성
 */
export const createNumberFormatter = (currencyCode?: string) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;

  return new Intl.NumberFormat(config.locale);
};

/**
 * 통화 코드로 퍼센트 포맷터 생성
 */
export const createPercentFormatter = (currencyCode?: string) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  const config = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;

  return new Intl.NumberFormat(config.locale, {
    style: 'percent',
    maximumFractionDigits: 2,
  });
};

/**
 * 통화 정보 가져오기
 */
export const getCurrencyInfo = (currencyCode?: string) => {
  const code = currencyCode?.toUpperCase() || 'USD';
  return CURRENCY_CONFIG[code] || CURRENCY_CONFIG.USD;
};

/**
 * 통화 값 포맷팅 (간단한 헬퍼)
 */
export const formatCurrency = (value: number, currencyCode?: string) => {
  return createCurrencyFormatter(currencyCode).format(value);
};

/**
 * 숫자 포맷팅 (간단한 헬퍼)
 */
export const formatNumber = (value: number, currencyCode?: string) => {
  return createNumberFormatter(currencyCode).format(value);
};

/**
 * 퍼센트 포맷팅 (간단한 헬퍼)
 */
export const formatPercent = (value: number, currencyCode?: string) => {
  return createPercentFormatter(currencyCode).format(value);
};
