import { useEffect, useState } from "react";
import { getReports, replyReport } from "../../services/report.service";

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [reply, setReply] = useState("");

  const fetchReports = async () => {
    const data = await getReports();
    setReports(data);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleReply = async (id) => {
    await replyReport(id, reply);
    setReply("");
    fetchReports();
  };

  return (
    <div className="container">
      <h2>Reports</h2>

      {reports.map((r) => (
        <div key={r.id} className="card">
          <p><b>{r.studentName}</b></p>
          <p>{r.issueType}</p>
          <p>{r.description}</p>
          <p>Status: {r.status}</p>

          {r.status === "open" && (
            <>
              <input
                className="input"
                placeholder="Reply"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />

              <button
                className="btn"
                onClick={() => handleReply(r.id)}
              >
                Reply
              </button>
            </>
          )}

          {r.adminReply && <p>Reply: {r.adminReply}</p>}
        </div>
      ))}
    </div>
  );
};

export default ReportsPage;