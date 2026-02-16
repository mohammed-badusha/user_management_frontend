import { Link } from "react-router-dom";
import type { User } from "../types/user";
import { calculateAge, formatDateOnly } from "../utils/date";

export default function UsersTable({ users }: { users: User[] }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>User</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Age</th>
          <th>Created Date</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>
              <Link className="link" to={`/users/${u.id}/edit`}>
                {u.first_name} {u.last_name}
              </Link>
            </td>

            <td>{u.email}</td>
            <td>{u.phone_number ?? "-"}</td>

            <td>{calculateAge(u.date_of_birth)}</td>

          
            <td>{formatDateOnly(u.created_at)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
