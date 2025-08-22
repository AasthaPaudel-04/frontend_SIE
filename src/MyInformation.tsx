function MyInformation({
  id,
  name,
  email,
}: {
  id: string;
  name: string;
  email?: string;
}) {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <h3>{name}</h3>
        <span className="user-id">ID: {id.slice(-8)}</span>
      </div>
      <div className="user-card-body">
        <div className="user-info-item">
          <span className="info-label">Name:</span>
          <span className="info-value">{name}</span>
        </div>
        <div className="user-info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">
            {email || "No email provided"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default MyInformation;