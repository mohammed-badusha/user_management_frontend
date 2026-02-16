import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import Popup from "../components/Popup_temp";
import { createUser } from "../api/users";
import type { User } from "../types/user";
import { getErrorMessage } from "../utils/error";

export default function AddUserPage() {
  const navigate = useNavigate();

  const [popupOpen, setPopupOpen] = useState(false);
  const [popupTitle, setPopupTitle] = useState("Message");
  const [popupMessage, setPopupMessage] = useState("");

  function showPopup(title: string, message: string) {
    setPopupTitle(title);
    setPopupMessage(message);
    setPopupOpen(true);
  }

  async function handleCreate(payload: Partial<User>) {
    try {
      await createUser(payload);
      showPopup("Success", "Successfully stored");
    } catch (e: unknown) {
      showPopup("Error", getErrorMessage(e));
    }
  }

  function handleClose() {
    setPopupOpen(false);
    if (popupTitle === "Success") navigate("/users");
  }

  return (
    <div>
      <h2>Add User</h2>

      <div className="card">
        <UserForm
          submitText="Create"
          onSubmit={handleCreate}
          onError={(msg) => showPopup("Validation Error", msg)} 
        />
      </div>

      <Popup open={popupOpen} title={popupTitle} message={popupMessage} onClose={handleClose} />
    </div>
  );
}
