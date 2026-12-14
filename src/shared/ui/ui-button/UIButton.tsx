import type { FC, ReactNode } from "react";

import styles from "./UIButton.module.scss";

type tButtonSize = 'sm' | 'md' | 'lg';
type tButtonVariant = 'primary' | 'secondary';
type tButtonType = 'button' | 'submit' | 'reset';

interface IPropsButton {
    onClick?: () => void;
    text?: number | string;
    icon?: ReactNode;
    disabled?: boolean;
    isActive?: boolean;
    buttonSize: tButtonSize;
    buttonVariant: tButtonVariant;
    buttonType?: tButtonType;
}

const UIButton: FC<IPropsButton> = (
    {
        onClick,
        text,
        icon,
        isActive = false,
        buttonSize = 'md',
        buttonVariant = 'primary',
        buttonType = 'button',
        disabled,
    }) =>
{

    const classes = [
        styles.button,
        styles[`button--${buttonSize}`],
        styles[`button--${buttonVariant}`],
        isActive && styles["is-active"],
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            onClick={onClick}
            type={buttonType}
            className={classes}
            disabled={disabled}
            aria-pressed={isActive || undefined}
        >
            {icon && <span className={styles.button__icon}>{icon}</span>}
            {text && <span className={styles.button__text}>{text}</span>}
        </button>
    );
};

export default UIButton;