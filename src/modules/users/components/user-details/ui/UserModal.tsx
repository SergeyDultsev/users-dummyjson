import { type FC } from "react";

import type { IUser } from "@modules/users";
import {
    transformUserSections,
} from "@modules/users/components/user-details/utils/transformUserSections.ts";

import styles from './UserModal.module.scss';
import {UIButton} from "@/shared";

interface IUserModalProps {
    user: IUser;
    close: () => void;
}

export const UserModal: FC<IUserModalProps> = ({ user, close }) => {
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

                <UIButton
                    onClick={close}
                    text={'Закрыть'}
                    buttonVariant={'primary'}
                    buttonSize={'lg'}
                />
            </div>

            <div className={styles['user-modal__body']}>
                {userSections.map(section => {

                    return (
                            <div className={styles['user-modal__info']}
                                 key={section.key}
                            >
                                <h3 className={styles['user-modal__info-title']}>
                                    {section.title}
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