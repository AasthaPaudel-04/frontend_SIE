import axios from "axios";
import { useEffect, useState } from "react";

export interface IProfile {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  bio: string;
  profilePicture: string;
  skills: Array<{
    name: string;
    level: "Beginner" | "Intermediate" | "Advanced";
  }>;
  github: string;
  linkedin: string;
  portfolioUrl: string;
}

function ProfilePage() {
  const [profile, setProfile] = useState<IProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const [bio, setBio] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }
    try {
      const response = await axios.get("http://localhost:5000/users/profile/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const profileData = response.data.profile;
      setProfile(profileData);
      setBio(profileData.bio);
      setGithub(profileData.github);
      setLinkedin(profileData.linkedin);
      setPortfolioUrl(profileData.portfolioUrl);
    } catch (error) {
      console.error("Error fetching profile:", error);
      alert("Failed to load profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const accessToken = localStorage.getItem("accessToken");

    try {
      await axios.put(
        "http://localhost:5000/users/profile",
        { bio, github, linkedin, portfolioUrl },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      alert("Profile updated successfully!");
      setIsEditing(false);
      fetchProfile();
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  if (isLoading) return <p style={{ textAlign: "center", marginTop: "2rem" }}>Loading profile...</p>;
  if (!profile) return <p style={{ textAlign: "center", marginTop: "2rem" }}>Profile not found</p>;

  // Reusable styles
  const containerStyle = {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    padding: "2rem",
    fontFamily: "system-ui, -apple-system, sans-serif",
    minHeight: "100vh",
    backgroundColor: "#5a8fd8ff",
    color: "#f8f8f8",
  };

  const cardStyle = {
    backgroundColor: "#f4f7fdff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
    marginBottom: "1.5rem",
    width: "100%",
    maxWidth: "500px",
  };

  const headingStyle = { fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem", color: "#5b38daff" };
  const subHeadingStyle = { fontSize: "1rem", color: "#37588aff", marginBottom: "0.5rem" };
  const inputStyle = {
    width: "100%",
    padding: "0.5rem",
    borderRadius: "6px",
    border: "1px solid #9ca3af",
    marginBottom: "1rem",
    fontSize: "0.95rem",
    backgroundColor: "#f3f4f6",
    color: "#111827",
  };

  const buttonStyle = (bg: string, hoverBg: string) => ({
    backgroundColor: bg,
    color: "#fff",
    padding: "0.7rem 1.5rem",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    marginRight: "0.5rem",
    transition: "all 0.25s ease",
    display: "inline-block",
  });

  const handleHover = (e: React.MouseEvent<HTMLButtonElement>, color: string) => {
    const target = e.currentTarget;
    target.style.backgroundColor = color;
    target.style.transform = "translateY(-3px) scale(1.03)";
  };

  const handleHoverOut = (e: React.MouseEvent<HTMLButtonElement>, color: string) => {
    const target = e.currentTarget;
    target.style.backgroundColor = color;
    target.style.transform = "translateY(0) scale(1)";
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "2rem" }}>My Profile</h1>

      {/* User Info */}
      <div style={cardStyle}>
        <h2 style={headingStyle}>{profile.user.name}</h2>
        <p style={subHeadingStyle}>Email: {profile.user.email}</p>
      </div>

      {!isEditing ? (
        <>
          {/* Bio */}
          <div style={cardStyle}>
            <h3 style={headingStyle}>Bio:</h3>
            <p style={subHeadingStyle}>{profile.bio || "No bio added yet"}</p>
          </div>

          {/* Social Links */}
          <div style={cardStyle}>
            <h3 style={headingStyle}>Social Links:</h3>
            <p style={subHeadingStyle}>GitHub: {profile.github || "Not provided"}</p>
            <p style={subHeadingStyle}>LinkedIn: {profile.linkedin || "Not provided"}</p>
            <p style={subHeadingStyle}>Portfolio: {profile.portfolioUrl || "Not provided"}</p>
          </div>

          {/* Skills */}
          <div style={cardStyle}>
            <h3 style={headingStyle}>Skills:</h3>
            {profile.skills.length > 0 ? (
              <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", color: "#d1d5db" }}>
                {profile.skills.map((skill, index) => (
                  <li key={index}>
                    {skill.name} - {skill.level}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={subHeadingStyle}>No skills added yet</p>
            )}
          </div>

          <button
            onClick={() => setIsEditing(true)}
            style={buttonStyle("#16a34a", "#15803d")}
            onMouseEnter={(e) => handleHover(e, "#15803d")}
            onMouseLeave={(e) => handleHoverOut(e, "#16a34a")}
          >
            Edit Profile
          </button>
        </>
      ) : (
        <form onSubmit={handleSaveProfile} style={cardStyle}>
          <div>
            <label>Bio:</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself"
              rows={4}
              style={inputStyle}
            />
          </div>

          <div>
            <label>GitHub:</label>
            <input
              type="text"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="GitHub profile URL"
              style={inputStyle}
            />
          </div>

          <div>
            <label>LinkedIn:</label>
            <input
              type="text"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="LinkedIn profile URL"
              style={inputStyle}
            />
          </div>

          <div>
            <label>Portfolio URL:</label>
            <input
              type="text"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="Your portfolio website"
              style={inputStyle}
            />
          </div>

          <div>
            <button
              type="submit"
              style={buttonStyle("#2563eb", "#1d4ed8")}
              onMouseEnter={(e) => handleHover(e, "#1d4ed8")}
              onMouseLeave={(e) => handleHoverOut(e, "#2563eb")}
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              style={buttonStyle("#6b7280", "#4b5563")}
              onMouseEnter={(e) => handleHover(e, "#4b5563")}
              onMouseLeave={(e) => handleHoverOut(e, "#6b7280")}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProfilePage;
