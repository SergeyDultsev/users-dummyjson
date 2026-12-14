interface IVariant {
    label: string;
    value: number;
}

export const DEFAULT_PAGES: number = 10;
export const START_PAGE: number = 1;

export const DEFAULT_PER_PAGE: number = 10;
export const VARIANTS_PER_PAGE: IVariant[] = [
    {
        label: '5',
        value: 5,
    },
    {
        label: '10',
        value: 10,
    },
    {
        label: '20',
        value: 20,
    },
    {
        label: '40',
        value: 40,
    },
    {
        label: '50',
        value: 50,
    },
];