import * as React from "react";
import type { IUser, IUserSort } from "@modules/users";

export const MIN_COLUMN_WIDTH = 50;
export const MAX_COLUMN_WIDTH = 150;

interface IUserColumn {
    key: string;
    label: string;
    widthColumn: number;
    sortField?: IUserSort['field'];
    render: (user: IUser) => React.ReactNode;
}

export const USER_COLUMNS: IUserColumn[] = [
    {
        key: 'role',
        label: 'Роль',
        sortField: 'role',
        widthColumn: 100,
        render: (user) => user.role
    },
    {
        key: 'firstName',
        label: 'Имя',
        sortField: 'firstName',
        widthColumn: 100,
        render: (user) => user.firstName
    },
    {
        key: 'lastName',
        label: 'Фамилия',
        sortField: 'lastName',
        widthColumn: 100,
        render: (user) => user.lastName
    },
    {
        key: 'maidenName',
        label: 'Отчество',
        sortField: 'maidenName',
        widthColumn: 100,
        render: (user) => user.maidenName
    },
    {
        key: 'email',
        label: 'Почта',
        sortField: 'email',
        widthColumn: 100,
        render: (user) => user.email
    },
    {
        key: 'phone',
        label: 'Номер телефона',
        sortField: 'phone',
        widthColumn: 100,
        render: (user) => user.phone
    },
    {
        key: 'age',
        label: 'Возраст',
        sortField: 'age',
        widthColumn: 100,
        render: (user) => user.age
    },
    {
        key: 'gender',
        label: 'Пол',
        sortField: 'gender',
        widthColumn: 100,
        render: (user) => user.gender
    },
    {
        key: 'country',
        label: 'Страна',
        widthColumn: 100,
        render: (user) => user.address.country
    },
    {
        key: 'city',
        label: 'Город',
        widthColumn: 100,
        render: (user) => user.address.city
    },
    {
        key: 'address',
        label: 'Адрес',
        widthColumn: 100,
        render: (user) => user.address.address
    },
];
