import { type FC } from "react";

import { UIButton } from "@/shared";

import styles from './ErrorMessage.module.scss';

interface IErrorMessageProps {
    errorMessage?: string;
    refetchUser: () => void;
}

export const ErrorMessage: FC<IErrorMessageProps> = (
    {
        errorMessage,
        refetchUser,
    }) =>
{
    return (
        <div className={styles["error-block"]}>
            <h3 className={styles["error-block__title"]}>Не удалось загрузить пользователей.</h3>
            <p className={styles["error-block__description"]}>{errorMessage}</p>
            <UIButton
                onClick={() => refetchUser()}
                text={'Повторить попытку'}
                buttonSize={'md'}
                buttonVariant={'primary'}
            />
        </div>
    );
};;