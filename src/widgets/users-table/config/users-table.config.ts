import type { IUser } from "@shared/interface/IUser.ts";
import * as React from "react";

export const MIN_COLUMN_WIDTH = 50;
export const MAX_COLUMN_WIDTH = 150;

interface IUserColumn {
    key: string;
    label: string;
    widthColumn: number;
    render: (user: IUser) => React.ReactNode;
}

export const USER_COLUMNS: IUserColumn[] = [
    {
        key: 'role',
        label: 'Роль',
        widthColumn: 100,
        render: (user) => user.role
    },
    {
        key: 'name',
        label: 'Имя',
        widthColumn: 100,
        render: (user) => user.firstName
    },
    {
        key: 'lastName',
        label: 'Фамилия',
        widthColumn: 100,
        render: (user) => user.lastName
    },
    {
        key: 'maidenName',
        label: 'Отчество',
        widthColumn: 100,
        render: (user) => user.maidenName
    },
    {
        key: 'age',
        label: 'Возраст',
        widthColumn: 100,
        render: (user) => user.age
    },
    {
        key: 'gender',
        label: 'Пол',
        widthColumn: 100,
        render: (user) => user.gender
    },
    {
        key: 'phone',
        label: 'Номер телефона',
        widthColumn: 100,
        render: (user) => user.phone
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
