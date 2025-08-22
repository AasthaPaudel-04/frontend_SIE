import axios from "axios";
import { useEffect, useState } from "react";
import MyInformation from "../../MyInformation";

export interface IAuthUserList {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  __v: number;
}

function AuthHomePage() {
  const [users, setUsers] = useState<IAuthUserList[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:5000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const userList: IAuthUserList[] = response?.data?.users || [];
        setUsers(userList);
      } catch (error: any) {
        console.log("error => ", error);
        const errors = error?.response?.data?.message || "An error occurred";
        setError(errors);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="page-container">
        <div className="loading">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="error-message">
          <h3>Error loading users</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to QuizMaster Pro - Manage your quiz experience</p>
      </div>
      
      {users.length === 0 ? (
        <div className="no-data">
          <h3>No users found</h3>
          <p>There are no registered users in the system yet.</p>
        </div>
      ) : (
        <>
          <h2 className="section-title">Registered Users ({users.length})</h2>
          <div className="users-grid">
            {users.map((user, index) => (
              <MyInformation
                key={user._id || index}
                id={user._id}
                name={user.name}
                email={user.email}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default AuthHomePage;