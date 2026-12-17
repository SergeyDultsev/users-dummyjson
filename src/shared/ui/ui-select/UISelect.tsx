import { useEffect, useRef, useState } from 'react';
import styles from './UISelect.module.scss';

export interface ISelectOption<T> {
    value: T;
    label: string;
}

interface ISelectProps<T extends string | number | null> {
    options: ISelectOption<T>[];
    value: T;
    onChange: (value: number | string | null) => void;
    direction: 'top' | 'bottom';
    className?: string;
}

export const UISelect = <T extends string | number | null>({
        options,
        value,
        onChange,
        direction,
        className
    }: ISelectProps<T>) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(() =>
        Math.max(0, options.findIndex((o) => o.value === value))
    );

    const rootRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const selected = options.find((o) => o.value === value) ?? options[0];

    useEffect(() => {
        if (!isOpen) return;
        const onDocClick = (e: MouseEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener('mousedown', onDocClick);
        return () => document.removeEventListener('mousedown', onDocClick);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) listRef.current?.focus();
    }, [isOpen]);

    const open = () => {
        setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)));
        setIsOpen(true);
    };

    const select = (idx: number) => {
        const opt = options[idx];
        if (!opt) return;
        onChange(opt.value);
        setIsOpen(false);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
                e.preventDefault();
                open();
            }
            return;
        }

        switch (e.key) {
            case 'Escape':
                e.preventDefault();
                setIsOpen(false);
                break;
            case 'ArrowDown':
                e.preventDefault();
                setActiveIndex((i) => Math.min(options.length - 1, i + 1));
                break;
            case 'ArrowUp':
                e.preventDefault();
                setActiveIndex((i) => Math.max(0, i - 1));
                break;
            case 'Home':
                e.preventDefault();
                setActiveIndex(0);
                break;
            case 'End':
                e.preventDefault();
                setActiveIndex(options.length - 1);
                break;
            case 'Enter':
            case ' ':
                e.preventDefault();
                select(activeIndex);
                break;
            case 'Tab':
                setIsOpen(false);
                break;
        }
    };

    const classes = [
        styles.select,
        className ?? '',
        isOpen ? styles['select--open'] : '',
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            ref={rootRef}
            className={classes}
            onKeyDown={onKeyDown}
            tabIndex={0}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls="ui-select-list"
            aria-activedescendant={isOpen ? `ui-select-opt-${activeIndex}` : undefined}
        >
            <button
                type="button"
                className={styles.select__trigger}
                onClick={() => (isOpen ? setIsOpen(false) : open())}
            >
                <span className={styles.select__value}>{selected?.label}</span>
                <span className={styles.select__arrow} aria-hidden />
            </button>

            {isOpen && (
                <ul
                    id="ui-select-list"
                    ref={listRef}
                    role="listbox"
                    className={[
                        styles.select__list,
                        styles[`select__list--${direction}`],
                    ].join(' ')}
                    tabIndex={-1}
                >
                    {options.map((opt, idx) => {
                        const isSelected = opt.value === value;
                        const isActive = idx === activeIndex;
                        return (
                            <li
                                key={opt.value}
                                id={`ui-select-opt-${idx}`}
                                role="option"
                                aria-selected={isSelected}
                                className={[
                                    styles.select__option,
                                    isSelected ? styles['select__option--selected'] : '',
                                    isActive ? styles['select__option--active'] : '',
                                ].join(' ')}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => select(idx)}
                            >
                                {opt.label}
                                {isSelected && (
                                    <span className={styles.select__check} aria-hidden>✓</span>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};