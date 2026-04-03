import useAuthStore from "../../stores/authStore";
import useNotifications from "../../hooks/useNotifications";
import { markAsRead } from "../../services/notification.service";

const NotificationsPage = () => {
  const { user } = useAuthStore();
  const notifications = useNotifications(user?.uid);

  return (
    <div className="container">
      <h2>Notifications</h2>

      {notifications.map((n) => (
        <div key={n.id} className="card">
          <h3>{n.title}</h3>
          <p>{n.message}</p>

          <button
            className="btn"
            onClick={() => markAsRead(n.id, user.uid)}
          >
            Mark as Read
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationsPage;