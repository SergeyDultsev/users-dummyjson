import { type FC, useState } from "react";

import type { IUserFilters } from "@modules/users/interface/IUser.ts";
import { UIButton } from "@/shared";
import { UISelect } from "@shared/ui/ui-select/UISelect.tsx";
import {
    GENDER_FILTER_VARIANT,
    ROLE_FILTER_VARIANT
} from "@modules/users/components/user-filter/config/user-filter.config.ts";
import { EMPTY_USER_FILTERS } from "@modules/users/api/users.constants.ts";


import styles from "./UserFilterModal.module.scss";

interface UserFilterModalProps {
    filters: IUserFilters;
    setFilter: <K extends keyof IUserFilters>(
        key: K,
        value: IUserFilters[K]
    ) => void;
    resetFilters: () => void;
    close: () => void;
}

export const UserFilterModal: FC<UserFilterModalProps> = ({ filters, setFilter, resetFilters, close }) => {
    const [draftFilter, setDraftFilter] = useState<IUserFilters>(filters);

    const updFilter = <T extends keyof IUserFilters>(
        key: T,
        value: IUserFilters[T] | null
    ) => {
        if (value === null && draftFilter[key] === null) return;

        setDraftFilter({ ...EMPTY_USER_FILTERS, [key]: value });
        setFilter(key, value);
    }

    const handleReset = () => {
        setDraftFilter(EMPTY_USER_FILTERS);
        resetFilters();
    };

    return (
        <section
            className={styles['user-filter-modal']}
        >
            <h2 className={styles['user-filter-modal__title']}>
                Фильтры пользователей
            </h2>

            <div className={styles['user-filter-modal__variant-list']}>
                <div className={styles['user-filter-modal__variant-item']}>
                    <p className={styles['user-filter-modal__variant-title']}>Пол</p>
                    <UISelect
                        options={GENDER_FILTER_VARIANT}
                        value={draftFilter.gender}
                        onChange={(value) => updFilter('gender', value as IUserFilters['gender'])}
                        direction={'bottom'}
                    />
                </div>
                <div className={styles['user-filter-modal__variant-item']}>
                    <p className={styles['user-filter-modal__variant-title']}>Роль</p>
                    <UISelect
                        options={ROLE_FILTER_VARIANT}
                        value={draftFilter.role}
                        onChange={(value) => updFilter('role', value as IUserFilters['role'])}
                        direction={'bottom'}
                    />
                </div>
            </div>

            <div className={styles['user-filter-modal__footer']}>
                <UIButton
                    onClick={handleReset}
                    text={'Сбросить'}
                    buttonVariant={'secondary'}
                    buttonSize={'lg'}
                />
                <UIButton
                    onClick={close}
                    text={'Закрыть'}
                    buttonVariant={'primary'}
                    buttonSize={'lg'}
                />
            </div>
        </section>
    );
};