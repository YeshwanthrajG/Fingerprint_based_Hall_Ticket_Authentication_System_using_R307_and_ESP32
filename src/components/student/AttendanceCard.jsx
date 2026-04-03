const AttendanceCard = ({ record }) => {
  const getColor = () => {
    if (record.status === "present") return "green";
    if (record.status === "absent") return "red";
    return "orange";
  };

  return (
    <div
      style={{
        border: "1px solid",
        padding: "15px",
        marginTop: "10px",
      }}
    >
      <h3>{record.studentName}</h3>

      <p>Status:
        <span style={{ color: getColor(), marginLeft: "10px" }}>
          {record.status.toUpperCase()}
        </span>
      </p>

      <p>Exam ID: {record.examId}</p>

      <p>
        Time:{" "}
        {record.markedAt
          ? new Date(record.markedAt).toLocaleString()
          : "Not marked"}
      </p>

      <p>Remark: {record.remarks}</p>
    </div>
  );
};

export default AttendanceCard;