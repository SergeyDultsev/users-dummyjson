export interface ICoordinates {
    lat: number;
    lng: number;
}

export interface IAddress {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: ICoordinates;
    country: string;
}

export interface IHair {
    color: string;
    type: string;
}

export interface IBank {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
}

export interface ICompany {
    department: string;
    name: string;
    title: string;
    address: IAddress;
}

export interface ICrypto {
    coin: string;
    wallet: string;
    network: string;
}

export interface IUser {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    username: string;
    birthDate: string;
    image: string;
    bloodGroup: string;
    height: number;
    weight: number;
    eyeColor: string;
    hair: IHair;
    ip: string;
    address: IAddress;
    macAddress: string;
    university: string;
    bank: IBank;
    company: ICompany;
    ein: string;
    userAgent: string;
    crypto: ICrypto;
    role: string;
}

export interface IUsersResponse {
    users: IUser[];
    total: number;
    skip: number;
    limit: number;
}

type tSortField =
    | 'role'
    | 'firstName'
    | 'lastName'
    | 'maidenName'
    | 'email'
    | 'phone'
    | 'gender'
    | 'age'
    | 'height'
    | 'weight';
type tSortOrder = 'asc' | 'desc';

export interface IUserSort {
    field: tSortField;
    order: tSortOrder;
}

export type TGender = 'man' | 'woman';
export type TRole = 'user' | 'moderator' | 'admin';

export interface IUserFilters {
    gender: TGender | null;
    role: TRole | null;
}


export interface IUserQuery {
    search: string;
    sortBy: IUserSort | null;
    filterKey: IUserFilters | null;
}