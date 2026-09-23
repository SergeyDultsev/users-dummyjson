import UsersTable from "@/widgets/users-table/ui/UsersTable.tsx";
import UILoader from "@shared/ui/ui-loader/UILoader.tsx";
import { useAllUsers } from "@/services/user/user.queries.ts";

const App = () => {
    const { data, isLoading } = useAllUsers();

    return (
        <section className={'container'}>
            {isLoading ? (
                <UILoader />
            ): (
                <UsersTable
                    data={data?.users ?? []}
                />
            )}
        </section>
    )
}

export default App
