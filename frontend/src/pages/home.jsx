import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import VideocamIcon from '@mui/icons-material/Videocam';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {

    const navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");
    const { addToUserHistory } = useContext(AuthContext);

    const handleJoinVideoCall = async () => {
        if (!meetingCode) return;
        await addToUserHistory(meetingCode);
        navigate(`/${meetingCode}`);
    };

    return (
        <>
            {/* NAVBAR — unchanged */}
            <div
                style={{
                    height: "60px",
                    padding: "0 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: "1px solid #e0e0e0",
                    background: "#fff"
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <VideocamIcon color="primary" />
                    <h2 style={{ margin: 0, fontSize: "18px" }}>
                        Sigma Video Call 🙂
                    </h2>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <IconButton onClick={() => navigate("/history")}>
                        <RestoreIcon />
                    </IconButton>

                    <Button
                        size="small"
                        onClick={() => {
                            localStorage.removeItem("token");
                            navigate("/auth");
                        }}
                    >
                        Logout
                    </Button>
                </div>
            </div>

            {/* BODY */}
            <div
                style={{
                    minHeight: "calc(100vh - 60px)",
                    display: "flex",
                    flexWrap: "wrap",
                    padding: "32px",
                    gap: "32px",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#fafafa"   // subtle body style
                }}
            >
                {/* LEFT CONTENT */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "280px",
                        maxWidth: "420px",
                        background: "#fff",
                        padding: "24px",
                        borderRadius: "8px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)" // light depth
                    }}
                >
                    <h2 style={{ marginBottom: "6px" }}>
                        Join a meeting 👋
                    </h2>

                    <p style={{ marginTop: 0, color: "#555", fontSize: "14px" }}>
                        Enter a meeting code to start or join a video call
                    </p>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "16px",
                            flexWrap: "wrap"
                        }}
                    >
                        <TextField
                            fullWidth
                            label="Meeting Code"
                            variant="outlined"
                            value={meetingCode}
                            onChange={e => setMeetingCode(e.target.value)}
                        />

                        <Button
                            variant="contained"
                            onClick={handleJoinVideoCall}
                            style={{ minWidth: "100px" }}
                        >
                            Join
                        </Button>
                    </div>
                </div>

                {/* RIGHT IMAGE — smaller & clean */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "220px",
                        textAlign: "center"
                    }}
                >
                    <img
                        srcSet="/logo3.png"
                        alt="video call"
                        style={{
                            width: "500px",     
                            maxWidth: "100%",
                            opacity: 0.9
                        }}
                    />
                </div>
            </div>
        </>
    );
}

export default withAuth(HomeComponent);
