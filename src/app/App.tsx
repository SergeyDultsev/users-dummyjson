import UsersTable from "@/features/users-table/ui/users-table/ui/UsersTable.tsx";
import UILoader from "@shared/ui/ui-loader/UILoader.tsx";
import { useAllUsers } from "@/features/users-table/api/user.queries.ts";
import type { IUser } from "@shared/interface/IUser.ts";
import { UserModal } from "@/features/users-table/ui/user-modal/UserModal.tsx";
import { useModal } from "@shared/hooks/useModal.ts";

const App = () => {
    const { data, isLoading } = useAllUsers();

    const modal = useModal();

    const openUserModal = (user: IUser) => {
        modal?.openModal(<UserModal user={user} />);
    };

    return (
        <section className={'container'}>
            {isLoading ? (
                <UILoader />
            ): (
                <UsersTable
                    data={data?.users ?? []}
                    onClick={openUserModal}
                />
            )}
        </section>
    )
}

export default App
