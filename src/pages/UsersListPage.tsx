import { useEffect, useMemo, useState } from "react";
import { fetchUsers } from "../api/users";
import UsersTable from "../components/UsersTable";
import type { User } from "../types/user";
import { getErrorMessage } from "../utils/error";

export default function UsersListPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const limit = 10;

  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalPages = useMemo(() => {
    return totalCount > 0 ? Math.ceil(totalCount / limit) : 1;
  }, [totalCount, limit]);

  async function load() {
    try {
      setLoading(true);
      setError("");

      const res = await fetchUsers({ page, limit });
      setUsers(res.data);
      setTotalCount(res.total_count);
    } catch (e: unknown) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const disablePrev = page === 1 || loading;
  const disableNext = loading || page >= totalPages;

  return (
    <div>
      <h2>Users</h2>

      <div className="card">
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <UsersTable users={users} />}

      
        <div className="pager-bar">
          
       
          <div className="pager-info">
            Page: <b>{page}</b> / <b>{totalPages}</b> (Total: <b>{totalCount}</b>)
          </div>

       
          <div className="pager-actions">
            <button
              className="btn"
              disabled={disablePrev}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>

            <button
              className="btn"
              disabled={disableNext}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
