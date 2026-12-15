import type { ISelectOption } from '@shared/ui/ui-select/interface';
import type { TGender, TRole } from '@modules/users/interface/IUser';

export const GENDER_FILTER_VARIANT: ISelectOption<TGender | null>[] = [
    {
        value: null,
        label: 'Все',
    },
    {
        value: 'man',
        label: 'Мужчина',
    },
    {
        value: 'woman',
        label: 'Женщина',
    },
];

export const ROLE_FILTER_VARIANT: ISelectOption<TRole | null>[] = [
    {
        value: null,
        label: 'Все',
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