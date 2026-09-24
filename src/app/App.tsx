import UsersTable from "@/features/users/ui/users-table/ui/UsersTable.tsx";
import UILoader from "@shared/ui/ui-loader/UILoader.tsx";
import { useAllUsers } from "@/features/users/api/user.queries.ts";
import type { IUser } from "@shared/interface/IUser.ts";
import { UserModal } from "@/features/users/ui/user-modal/UserModal.tsx";
import { useModal } from "@shared/hooks/useModal.ts";

const App = () => {
    const { data, isLoading } = useAllUsers();

    const { openModal } = useModal();

    const openUserModal = (user: IUser) => {
        openModal(<UserModal user={user} />);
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
