import UsersTable from "@/widgets/users-table/ui/UsersTable.tsx";
import { useEffect, useState } from "react";
import { fetchUsers } from "@shared/api/getUsers.ts";
import type { IUser } from "@shared/interface/IUser.ts";

const App = () => {
    const [users, setUsers] = useState<IUser[]>([]);

    useEffect(() => {
        const loadUsers = async () => {
            const data = await fetchUsers();
            setUsers(data?.users || []);
        }

        loadUsers();
    }, []);

    return (
        <section className={'container'}>
            <UsersTable data={users} />
        </section>
    )
}

export default App
