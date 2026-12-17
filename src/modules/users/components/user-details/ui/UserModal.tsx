import { type FC, useState } from "react";

import styles from './UserModal.module.scss';
import type { IUser } from "@modules/users";
import {
    transformUserSections,
    type tSectionKey
} from "@modules/users/components/user-details/utils/transformUserSections.ts";
import {UIDownIcon, UIUpIcon} from "@/shared";

export const UserModal: FC<{ user: IUser }> = ({ user }) => {
    const userSections = transformUserSections(user);

    return (
        <section
            className={styles['user-modal']}
        >
            <div className={styles['user-modal__header']}>
                <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className={styles['user-modal__avatar']}
                />
                <h2 className={styles['user-modal__name']}>{user.lastName} {user.firstName} {user.maidenName} ({user.role})</h2>
            </div>

            <div className={styles['user-modal__body']}>
                {userSections.map(section => {

                    return (
                            <div className={styles['user-modal__info']}
                                 key={section.key}
                            >
                                <h3 className={styles['user-modal__info-title']}>
                                    <button
                                        type="button"
                                    >
                                        {section.title}
                                    </button>
                                </h3>


                                <section
                                    className={styles['user-modal__info-body']}
                                >
                                    {section.fields.map((field) => (
                                        <article
                                            className={styles['user-modal__info-row']}
                                            key={field.label}
                                        >
                                            <span className={styles['user-modal__info-description']}>{field.label}:</span>
                                            <span className={styles['user-modal__info-text']}>{field.value}</span>
                                        </article>
                                    ))}
                            </section>
                        </div>
                    );
                })}
            </div>

        </section>
    );
};