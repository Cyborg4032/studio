
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UsersTable } from "./_components/users-table";
import { users } from "@/lib/data";

export default function UserManagementPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent>
                <UsersTable data={users} />
            </CardContent>
        </Card>
    )
}
