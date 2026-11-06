import style from './UserModal.module.scss';
import type { IUser } from "@modules/users";

export const UserModal: React.FC<{ user: IUser }> = ({ user }) => {
    return (
        <section
            className={style['user-modal']}
            onClick={(e) => e.stopPropagation()}
        >
            <div className={style['user-modal__header']}>
                <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className={style['user-modal__avatar']}
                />
                <h2 className={style['user-modal__name']}>{user.lastName} {user.firstName} {user.maidenName}</h2>
            </div>

            <div className={style['user-modal__body']}>
                <section className={style['user-modal__info']}>

                    <h3
                        className={style['user-modal__info-title']}
                    >
                        Основная информация
                    </h3>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Роль:</span>
                        <span className={style['user-modal__info-text']}>{user.role}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Возраст:</span>
                        <span className={style['user-modal__info-text']}>{user.age}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Пол:</span>
                        <span className={style['user-modal__info-text']}>{user.gender}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Рост:</span>
                        <span className={style['user-modal__info-text']}>{user.height}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Вес:</span>
                        <span className={style['user-modal__info-text']}>{user.weight}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>День рождения:</span>
                        <span className={style['user-modal__info-text']}>{user.birthDate}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Университет:</span>
                        <span className={style['user-modal__info-text']}>{user.university}</span>
                    </article>

                </section>

                <section className={style['user-modal__info']}>

                    <h3
                        className={style['user-modal__info-title']}
                    >
                        Контактная информация
                    </h3>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Телефон:</span>
                        <span className={style['user-modal__info-text']}>{user.phone}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Почта:</span>
                        <span className={style['user-modal__info-text']}>{user.email}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Имя пользователя:</span>
                        <span className={style['user-modal__info-text']}>{user.username}</span>
                    </article>

                </section>

                <section className={style['user-modal__info']}>

                    <h3
                        className={style['user-modal__info-title']}
                    >
                        Адрес
                    </h3>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Страна:</span>
                        <span className={style['user-modal__info-text']}>{user.address?.country}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Город:</span>
                        <span className={style['user-modal__info-text']}>{user.address?.city}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Улица:</span>
                        <span className={style['user-modal__info-text']}>{user.address?.address}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Индекс:</span>
                        <span className={style['user-modal__info-text']}>{user.address?.postalCode}</span>
                    </article>

                </section>

                <section className={style['user-modal__info']}>

                    <h3
                        className={style['user-modal__info-title']}
                    >
                        Компания
                    </h3>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Должность:</span>
                        <span className={style['user-modal__info-text']}>{user.company.department}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Страна:</span>
                        <span className={style['user-modal__info-text']}>{user.company.address.country}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Название:</span>
                        <span className={style['user-modal__info-text']}>{user.company?.name}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Страна:</span>
                        <span className={style['user-modal__info-text']}>{user.company?.address.country}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Штат:</span>
                        <span className={style['user-modal__info-text']}>{user.company?.address.state}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Город:</span>
                        <span className={style['user-modal__info-text']}>{user.company?.address.city}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Улица:</span>
                        <span className={style['user-modal__info-text']}>{user.company?.address.address}</span>
                    </article>

                    <article className={style['user-modal__info-row']}>
                        <span className={style['user-modal__info-description']}>Индекс:</span>
                        <span className={style['user-modal__info-text']}>{user.company?.address.postalCode}</span>
                    </article>

                </section>

            </div>

        </section>
    );
};

export default UserModal;