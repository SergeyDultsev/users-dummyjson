import UsersTable from "@/widgets/users-table/ui/UsersTable.tsx";
import UILoader from "@shared/ui/ui-loader/UILoader.tsx";
import { useAllUsers } from "@/services/user/user.queries.ts";
import type { IUser } from "@shared/interface/IUser.ts";
import { UserModal } from "@/components/user-modal/UserModal.tsx";
import { useModal } from "@hooks/useModal.ts";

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
