export const DEFAULT_WIDTHS_COLUMNS = [100, 100, 100, 100, 100, 100, 150, 100, 100, 100];
export const MIN_COLUMN_WIDTH = 50;
export const MAX_COLUMN_WIDTH = 150;

export const USER_COLUMNS = [
    {
        key: 'role',
        label: 'Роль',
        render: (user) => user.role
    },
    {
        key: 'name',
        label: 'Имя',
        render: (user) => user.firstName
    },
    {
        key: 'lastName',
        label: 'Фамилия',
        render: (user) => user.lastName
    },
    {
        key: 'maidenName',
        label: 'Отчество',
        render: (user) => user.maidenName
    },
    {
        key: 'age',
        label: 'Возраст',
        render: (user) => user.age
    },
    {
        key: 'gender',
        label: 'Пол',
        render: (user) => user.gender
    },
    {
        key: 'phone',
        label: 'Номер телефона',
        render: (user) => user.phone
    },
    {
        key: 'country',
        label: 'Страна',
        render: (user) => user.address.country
    },
    {
        key: 'city',
        label: 'Город',
        render: (user) => user.address.city
    },
    {
        key: 'address',
        label: 'Адрес',
        render: (user) => user.address.address
    },
];
