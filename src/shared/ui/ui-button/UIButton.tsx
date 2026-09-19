import * as React from "react";

import styles from "./UIButton.module.scss";

interface IPropsButton {
    onClick?: () => void;
    text: string;
    icon?: React.ReactNode;
    disabled?: boolean;
    isActive: boolean;
}

export const UIButton: React.FC<IPropsButton> = (
    {
        onClick,
        text,
        icon,
        disabled,
        isActive,
    }) =>
{

    const className = [
        styles['button'],
        isActive && styles['button__active'],
    ].filter(Boolean).join(' ');

    return (
        <button
            className={className}
            onClick={onClick}
            disabled={disabled}
        >
            {icon} {text}
        </button>
    );
};