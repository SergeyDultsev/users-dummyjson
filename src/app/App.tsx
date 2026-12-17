import { type IUser, UserModal, UsersTable, useUsersQuery } from "@modules/users";
import { UIButton, UIFilterIcon, UIInput, UILoader, UIPagination } from "@/shared";
import { UserFilterModal } from "@modules/users/components/user-filter/ui/UserFilterModal.tsx";
import { useModal } from "@app/providers/Modal/useModal.ts";

const App = () => {
    const { openModal } = useModal();

    const {
        data,
        isLoading,
        error,
        refetch,
        pagination,
        sortBy,
        filters,
        updateQuery,
        updateSearch,
        updateFilter,
        resetFilters,
        totalPages,
    } = useUsersQuery();

    const openUserModal = (user: IUser) => {
        openModal(<UserModal user={user} />);
    };

    const openUserFilterModal = () => {
        openModal(<UserFilterModal
            filters={filters}
            setFilter={updateFilter}
            resetFilters={resetFilters}
        />);
    }

    if (error) {
        return (
            <section className="container">
                <div className="error-block">
                    <h3 className="error-block__title">Не удалось загрузить пользователей.</h3>
                    <p className="error-block__decription">{error.message}</p>
                    <UIButton
                        onClick={() => refetch()}
                        text={'Повторить попытку'}
                        buttonSize={'md'}
                        buttonVariant={'primary'}
                    />
                </div>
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

            <header className={'header'}>
                <UIInput
                    placeholder={'Поиск'}
                    type={'search'}
                    variant={'search'}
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
                sortBy={sortBy}
                onSortChange={(sort) => updateQuery({
                    sortBy: sort,
                })}
                showUser={openUserModal}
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
