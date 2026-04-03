import { useState } from "react";
import { sendNotification } from "../../services/notification.service";

const NotificationsPage = () => {
  const [form, setForm] = useState({
    title: "",
    message: "",
    targetUid: "",
  });

  const handleSend = async (e) => {
    e.preventDefault();

    await sendNotification({
      title: form.title,
      message: form.message,
      type: form.targetUid ? "targeted" : "broadcast",
      targetUid: form.targetUid || null,
    });

    alert("Notification sent");
  };

  return (
    <div className="container">
      <h2>Send Notification</h2>

      <form onSubmit={handleSend}>
        <input
          className="input"
          placeholder="Title"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          className="input"
          placeholder="Message"
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
        />

        <input
          className="input"
          placeholder="Target UID (optional)"
          onChange={(e) =>
            setForm({ ...form, targetUid: e.target.value })
          }
        />

        <button className="btn">Send</button>
      </form>
    </div>
  );
};

export default NotificationsPage;