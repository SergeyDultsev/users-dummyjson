export const userKeys = {
    all: ['users'] as const,
    default: (userId: number) => [...userKeys.all, 'details', userId] as const,
}