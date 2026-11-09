import type { IUser } from "@modules/users";

interface IUserSection {
    key: tSectionKey;
    title: string;
    fields: IFields[];
}

interface IFields {
    label: string;
    value: string | number;
}

export type tSectionKey =
    | 'mainInfo'
    | 'contentInfo'
    | 'addressInfo'
    | 'companyInfo'
    | 'bankInfo';

export const transformUserSections = (user: IUser) => {
    const sections: IUserSection[] = [
        {
            key: 'mainInfo',
            title: 'Основная информация',
            fields: [
                { label: 'Возраст', value: user.age },
                { label: 'Пол', value: user.gender },
                { label: 'Рост', value: user.height },
                { label: 'Вес', value: user.weight },
                { label: 'День рождения', value: user.birthDate },
                { label: 'Университет', value: user.university },
            ],
        },
        {
            key: 'contentInfo',
            title: 'Контактная информация',
            fields: [
                { label: 'Телефон', value: user.phone },
                { label: 'Почта', value: user.email },
                { label: 'Имя пользователя', value: user.username },
            ],
        },
        {
            key: 'addressInfo',
            title: 'Адрес',
            fields: [
                { label: 'Страна', value: user.address?.country },
                { label: 'Город', value: user.address?.city },
                { label: 'Улица', value: user.address?.address },
                { label: 'Индекс', value: user.address?.postalCode },
            ],
        },
        {
            key: 'companyInfo',
            title: 'Компания',
            fields: [
                { label: 'Должность', value: user.company.department },
                { label: 'Страна', value: user.company.address.country },
                { label: 'Название', value: user.company?.name },
                { label: 'Штат', value: user.company?.address.state },
                { label: 'Город', value: user.company?.address.city },
                { label: 'Улица', value: user.company?.address.address },
                { label: 'Индекс', value: user.company?.address.postalCode },
            ],
        },
        {
            key: 'bankInfo',
            title: 'Банк',
            fields: [
                { label: 'Срок действия карты', value: user.bank.cardExpire },
                { label: 'Номер карты', value: user.bank.cardNumber },
                { label: 'Тип карты', value: user.bank.cardType },
                { label: 'Валюта', value: user.bank.currency },
                { label: 'IBAN', value: user.bank.iban },
            ],
        },
    ];

    return sections;
}