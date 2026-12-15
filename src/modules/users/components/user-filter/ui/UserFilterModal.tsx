import { type FC } from "react";

import styles from "./UserFilterModal.module.scss";
import { UIButton } from "@/shared";
import { UISelect } from "@shared/ui/ui-select/UISelect.tsx";
import {
    GENDER_FILTER_VARIANT,
    ROLE_FILTER_VARIANT
} from "@modules/users/components/user-filter/config/user-filter.config.ts";

export const UserFilterModal: FC = () => {

    return (
        <section
            className={styles['user-filter-modal']}
            onClick={(e) => e.stopPropagation()}
        >
            <h2 className={styles['user-filter-modal__title']}>
                Фильтры пользователей
            </h2>

            <div className={styles['user-filter-modal__variant-list']}>
                <div className={styles['user-filter-modal__variant-item']}>
                    <p className={styles['user-filter-modal__variant-title']}>Пол</p>
                    <UISelect
                        options={GENDER_FILTER_VARIANT}
                        value={1}
                        onChange={(value: number | string) => console.log(value)}
                        direction={'bottom'}
                    />
                </div>
                <div className={styles['user-filter-modal__variant-item']}>
                    <p className={styles['user-filter-modal__variant-title']}>Роль</p>
                    <UISelect
                        options={ROLE_FILTER_VARIANT}
                        value={1}
                        onChange={(value:  number | string) => console.log(value)}
                        direction={'bottom'}
                    />
                </div>
            </div>

            <div className={styles['user-filter-modal__footer']}>
                <UIButton
                    text={'Применить'}
                    buttonVariant={'primary'}
                    buttonSize={'md'}
                />
                <UIButton
                    text={'Сбросить'}
                    buttonVariant={'secondary'}
                    buttonSize={'md'}
                />
            </div>
        </section>
    );
};