/** Главный город, телефон и регион обслуживания — единственное место, где они задаются. */
export const FOCUS_CITY = { slug: "tyumen", name: "Тюмень", in: "в Тюмени" } as const;

export const PHONE = { display: "+7 (908) 871-20-26", e164: "+79088712026", href: "tel:+79088712026" } as const;

export const AREA_SERVED = [
    { "@type": "City", name: FOCUS_CITY.name },
    { "@type": "Country", name: "Россия" },
];

/** Переключатель и блок всех городов. */
export const SHOW_CITY_SWITCHER: boolean = true;
