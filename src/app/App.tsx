import UsersTable from "@/features/users/components/users-table/ui/UsersTable.tsx";
import UILoader from "@shared/ui/ui-loader/UILoader.tsx";
import { useAllUsers } from "@/features/users/api/users.queries.ts";
import type { IUser } from "@shared/interface/IUser.ts";
import { UserModal } from "@/features/users/components/user-details/UserModal.tsx";
import { useModal } from "@shared/hooks/useModal.ts";
import { UIPagination } from "@shared/ui/ui-pagiantion/UIPagination.tsx";
import { usePagination } from "@shared/hooks/usePagination.ts";

const App = () => {
    const pagination = usePagination();
    const modal = useModal();

    const openUserModal = (user: IUser) => {
        modal?.openModal(<UserModal user={user} />);
    };

    const { data, isLoading, error } = useAllUsers(
        pagination.perPage,
        (pagination.page - 1) * pagination.perPage,
    );

    const totalPages = Math.ceil(
        (data?.total ?? 0) / pagination.perPage
    );

    if (error) {
        return <>Ошибка: {error}</>;
    }

    if (!isLoading && data?.users.length === 0) {
        return <>Нет пользователей</>;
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
