import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";
import Popup from "../components/Popup_temp";
import { fetchUserById, updateUser } from "../api/users";
import type { User } from "../types/user";
import { getErrorMessage } from "../utils/error";

export default function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState<Partial<User> | undefined>();
  const [loading, setLoading] = useState(false);

  const [popupOpen, setPopupOpen] = useState(false);
  const [popupTitle, setPopupTitle] = useState("Message");
  const [popupMessage, setPopupMessage] = useState("");

  function showPopup(title: string, message: string) {
    setPopupTitle(title);
    setPopupMessage(message);
    setPopupOpen(true);
  }

  function closePopup() {
    setPopupOpen(false);
    if (popupTitle === "Success") navigate("/users");
  }

  async function load() {
    if (!id) return;
    try {
      setLoading(true);
      const user = await fetchUserById(id);
      setInitialValues(user);
    } catch (e: unknown) {
      showPopup("Error", getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleUpdate(payload: Partial<User>) {
    if (!id) return;
    try {
      await updateUser(id, payload);
      showPopup("Success", "Successfully updated");
    } catch (e: unknown) {
      showPopup("Error", getErrorMessage(e));
    }
  }

  return (
    <div>
      <h2>Edit User</h2>

      <div className="card">
        {loading && <p>Loading...</p>}
        {!loading && initialValues && (
          <UserForm
            initialValues={initialValues}
            submitText="Update"
            onSubmit={handleUpdate}
            onError={(msg) => showPopup("Validation Error", msg)} 
          />
        )}
      </div>

      <Popup open={popupOpen} title={popupTitle} message={popupMessage} onClose={closePopup} />
    </div>
  );
}
