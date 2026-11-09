import { useState } from "react";
import { UsersTable, useAllUsers, UserModal, type IUser } from "@modules/users";
import { UIInput, UILoader, UIPagination, useDebounce, useModal, usePagination } from "@/shared";

const App = () => {
    const pagination = usePagination();
    const modal = useModal();
    const [search, setSearch] = useState<string>('');

    const openUserModal = (user: IUser) => {
        modal?.openModal(<UserModal user={user} />);
    };

    const { data, isLoading, error } = useAllUsers(
        pagination.perPage,
        (pagination.page - 1) * pagination.perPage,
        search,
    );

    const handleSearch = (value: string) => {
        debounceSearch(value);
    }

    const debounceSearch = useDebounce((value: string) => {
        setSearch(value);
    })

    const totalPages = Math.ceil(
        (data?.total ?? 0) / pagination.perPage
    );

    if (error) {
        return (
            <section className={'container'}>
                Ошибка
            </section>
        );
    }

    if (isLoading) {
        return (
            <section className={'container'}>
                <UILoader />
            </section>
        );
    }

    return (
        <section className={'container'}>

            <UIInput
                placeholder={'Поиск'}
                type={'search'}
                variant={'search'}
                onChange={(s) => handleSearch(s)}
            />

            <UsersTable
                data={data?.users ?? []}
                onClick={openUserModal}
            />

            <UIPagination
                totalPages={totalPages}
                total={data?.total || 0}
                currentPage={pagination.page}
                limit={pagination.perPage}
                onPageChange={(page) => pagination.handlePageChange(page)}
                onNext={() => pagination.handleNext(totalPages)}
                onPrev={pagination.handlePrev}
                onPerPageChange={(page) => pagination.handlePerPageChange(page)}
            />

        </section>
    )
}

export default App
