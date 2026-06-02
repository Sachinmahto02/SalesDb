import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import toast from "react-hot-toast";
import "./Profile.css";

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [info, setInfo] = useState({ full_name: user?.full_name||"", email: user?.email||"" });
  const [infoLoading, setInfoLoading] = useState(false);

  const [pw, setPw] = useState({ current_password:"", new_password:"", confirm:"" });
  const [pwLoading, setPwLoading] = useState(false);

  const [avatarLoading, setAvatarLoading] = useState(false);

  const saveInfo = async e => {
    e.preventDefault(); setInfoLoading(true);
    try {
      await api.put("/profile", info);
      await refreshUser();
      toast.success("Profile info saved");
    } catch(err) { toast.error(err.response?.data?.message||"Failed"); }
    finally { setInfoLoading(false); }
  };

  const uploadAvatar = async e => {
    const file = e.target.files[0]; if (!file) return;
    setAvatarLoading(true);
    const fd = new FormData(); fd.append("avatar", file);
    try {
      await api.post("/profile/avatar", fd, { headers: {"Content-Type":"multipart/form-data"} });
      await refreshUser(); toast.success("Profile picture updated");
    } catch(err) { toast.error(err.response?.data?.message||"Upload failed"); }
    finally { setAvatarLoading(false); }
  };

  const removeAvatar = async () => {
    if (!window.confirm("Remove profile picture?")) return;
    try { await api.delete("/profile/avatar"); await refreshUser(); toast.success("Picture removed"); }
    catch { toast.error("Failed to remove"); }
  };

  const changePassword = async e => {
    e.preventDefault();
    if (pw.new_password !== pw.confirm) return toast.error("New passwords do not match");
    if (pw.new_password.length < 6) return toast.error("New password must be at least 6 characters");
    setPwLoading(true);
    try {
      await api.put("/profile/password", { current_password: pw.current_password, new_password: pw.new_password });
      setPw({ current_password:"", new_password:"", confirm:"" });
      toast.success("Password changed successfully");
    } catch(err) { toast.error(err.response?.data?.message||"Failed"); }
    finally { setPwLoading(false); }
  };

  const avatarSrc = user?.avatar_url ? `http://localhost:5000${user.avatar_url}` : null;

  return (
    <div>
      <div className="page-header"><h2>Profile</h2><p>Manage your account info, picture and password</p></div>
      <div className="prof-grid">

        {/* Avatar */}
        <div className="card avatar-card">
          <h3>Profile Picture</h3>
          <div className="av-circle">
            {avatarSrc ? <img src={avatarSrc} alt="avatar"/> : <span>{user?.username?.[0]?.toUpperCase()}</span>}
            {avatarLoading && <div className="av-overlay"><span className="spinner"/></div>}
          </div>
          <p className="av-name">@{user?.username}</p>
          <p className="av-role">{user?.role}</p>
          <p className="av-since">Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}</p>
          <label className="btn btn-primary av-upload-btn">
            {avatarLoading ? "Uploading…" : "Upload Photo"}
            <input type="file" accept="image/*" onChange={uploadAvatar} hidden/>
          </label>
          {user?.avatar_url && (
            <button className="btn btn-danger" style={{width:"100%",marginTop:8}} onClick={removeAvatar}>
              Remove Photo
            </button>
          )}
          <p style={{fontSize:11,color:"var(--muted)",marginTop:8,textAlign:"center"}}>JPG, PNG, WebP · max 2MB</p>
        </div>

        {/* Edit info */}
        <div className="card">
          <h3>Personal Information</h3>
          <form className="prof-form" onSubmit={saveInfo}>
            <label>Full Name<input value={info.full_name} onChange={e=>setInfo(p=>({...p,full_name:e.target.value}))} placeholder="Your full name"/></label>
            <label>Email<input type="email" value={info.email} onChange={e=>setInfo(p=>({...p,email:e.target.value}))} placeholder="email@example.com"/></label>
            <label>Username<input value={user?.username||""} disabled style={{opacity:.5,cursor:"not-allowed"}}/></label>
            <button className="btn btn-primary" type="submit" disabled={infoLoading}>
              {infoLoading ? "Saving…" : "Save Changes"}
            </button>
          </form>
        </div>

        {/* Password */}
        <div className="card">
          <h3>Change Password</h3>
          <form className="prof-form" onSubmit={changePassword}>
            <label>Current Password<input type="password" value={pw.current_password} onChange={e=>setPw(p=>({...p,current_password:e.target.value}))} required/></label>
            <label>New Password<input type="password" value={pw.new_password} onChange={e=>setPw(p=>({...p,new_password:e.target.value}))} required minLength={6}/></label>
            <label>Confirm New Password<input type="password" value={pw.confirm} onChange={e=>setPw(p=>({...p,confirm:e.target.value}))} required/></label>
            <button className="btn btn-success" type="submit" disabled={pwLoading}>
              {pwLoading ? "Updating…" : "Update Password"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
