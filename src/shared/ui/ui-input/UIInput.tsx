import type { FC } from "react";

import styles from './UIInput.module.scss';

type tInputType = 'text' | 'search';

export interface IInputProps {
    placeholder: string
    variant?: 'base' | 'search'
    type: tInputType
    required?: boolean
    name?: string
    value?: string | number
    onChange?: (name: string, value: string | number) => void
}

const UIInput: FC<IInputProps> = (
    {
        placeholder,
        variant,
        type,
        required,
        name,
        value,
        onChange,
    }
) => {

    const className = [
        styles['input'],
        variant && styles[`input__${variant}`],
    ].filter(Boolean).join(' ');

    return (
        <input
            className={className}
            type={type}
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={(e) => onChange && onChange(name || e.target.value, e.target.value)}
        />
    );
};

export default UIInput;