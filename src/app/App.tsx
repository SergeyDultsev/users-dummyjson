import { type IUser, UserModal, UsersTable, useUsersQuery, UserFilterModal } from "@modules/users";
import { UIButton, UIFilterIcon, UIInput, UIPagination } from "@/shared";

import { useModal } from "@app/providers/Modal/useModal.ts";

const App = () => {
    const { openModal, closeModal } = useModal();

    const {
        data,
        isLoading,
        error,
        refetch,
        pagination,
        sortBy,
        filters,
        search,
        updateQuery,
        updateSearch,
        updateFilter,
        resetFilters,
        totalPages,
    } = useUsersQuery();

    const openUserModal = (user: IUser) => {
        openModal(<UserModal
            user={user}
            close={closeModal}
        />);
    };

    const openUserFilterModal = () => {
        openModal(<UserFilterModal
            filters={filters}
            setFilter={updateFilter}
            resetFilters={resetFilters}
            close={closeModal}
        />);
    }

    return (
        <section className={'container'}>

            <header className={'header'}>
                <UIInput
                    placeholder={'Поиск'}
                    type={'search'}
                    variant={'search'}
                    value={search}
                    onChange={(s) => updateSearch(s)}
                />

                <UIButton
                    icon={<UIFilterIcon />}
                    text={'Фильтры'}
                    buttonSize={'lg'}
                    buttonVariant={'primary'}
                    onClick={openUserFilterModal}
                />
            </header>

            <UsersTable
                data={data?.users ?? []}
                errorMessage={error?.message}
                isLoading={isLoading}
                sortBy={sortBy}
                onSortChange={(sort) => updateQuery({
                    sortBy: sort,
                })}
                showUser={openUserModal}
                refetchUser={() => refetch()}
            />

            <UIPagination
                totalPages={totalPages}
                total={data?.total ?? 0}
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

export default App;
