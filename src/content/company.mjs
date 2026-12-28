// Company facts and site-wide settings. Every page reads them from here.
const home = 'https://ick-plm.ru';
const origin = process.env.SITE_ORIGIN || home;
export const site = {
  home,
  origin,
  // A copy at a different address must not compete with the main site in search.
  preview: origin !== home,
  name: 'КСУОД',
  product: 'КСУОД IPS',
  year: 2026,
};

export const company = {
  legal: 'ООО «Инженерные Цифровые Комплексы»',
  short: 'ООО «ИЦК»',
  address: '105082, Российская Федерация, г. Москва, вн. тер. г. муниципальный округ Басманный, наб. Рубцовская, д. 3, стр. 1, помещ. 3А/1/14',
  hours: 'пн–пт, 9:00–18:00',
  phone: '+7 916 602 57 34',
  phoneHref: 'tel:+79166025734',
  sales: 'plm@ick-plm.ru',
  support: 'helpdesk@ick-plm.ru',
  director: 'ceo@ick-plm.ru',
};

export const docsBase = 'https://files.ick-plm.ru/';
export const docs = [
  { name: 'КСУОД IPS Search', files: [
    ['Описание', 'КСУОД_IPS_Search_Описание.pdf'],
    ['Руководство пользователя', 'КСУОД_IPS_Search_Руководство_пользователя.pdf'],
    ['Руководство администратора', 'КСУОД_IPS_Search_Руководство_администратора.pdf'],
  ] },
  { name: 'КСУОД IPS Techcard', files: [
    ['Описание', 'КСУОД_IPS_TechCard_Описание.pdf'],
    ['Руководство пользователя', 'КСУОД_IPS_TechCard_Руководство_пользователя.pdf'],
    ['Руководство администратора', 'КСУОД_IPS_TechCard_Руководство_администратора.pdf'],
  ] },
  { name: 'КСУОД IPS Сервер приложений', files: [
    ['Описание функциональных характеристик', 'КСУОД_IPS_Сервер_приложений_Описание_функциональных_характеристик.pdf'],
    ['Руководство пользователя', 'КСУОД_IPS_Сервер_приложений_Руководство_пользователя.pdf'],
    ['Руководство по установке', 'КСУОД_IPS_Сервер_приложений_Руководство_по_установке.pdf'],
  ] },
];
