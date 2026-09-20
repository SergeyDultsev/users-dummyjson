import UsersTable from "@components/users-table/ui/UsersTable.tsx";

const HomePage: React.FC = () => {
    return (
        <section className={'container'}>
            <UsersTable data={[]} />
        </section>
    );
}

export default HomePage;