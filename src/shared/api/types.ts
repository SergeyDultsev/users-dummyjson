export interface IResponse<T> {
    data: T;
    message: string;
    status: number;
}

export const DEFAULT_PER_PAGE = 10;
export const START_PAGE = 1;