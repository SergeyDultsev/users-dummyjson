import type { ISelectOption } from "@shared/ui/ui-select/UISelect.tsx";
import type { TGender, TRole } from '@modules/users/interface/IUser';

export const GENDER_FILTER_VARIANT: ISelectOption<TGender | null>[] = [
    {
        value: null,
        label: 'По умолчанию',
    },
    {
        value: 'male',
        label: 'Мужчина',
    },
    {
        value: 'female',
        label: 'Женщина',
    },
];

export const ROLE_FILTER_VARIANT: ISelectOption<TRole | null>[] = [
    {
        value: null,
        label: 'По умолчанию',
    },
    {
        value: 'user',
        label: 'Пользователь',
    },
    {
        value: 'moderator',
        label: 'Модератор',
    },
    {
        value: 'admin',
        label: 'Администратор',
    },
];