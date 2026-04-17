import styles from "./App.module.css";
import axios from "axios";
import { useEffect, useState } from "react";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

const MEDALS = ["🥇", "🥈", "🥉"];

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function displayUser() {
      try {
        const response = await axios.get(
          `${url}/rest/v1/Leaderboard?select=*&order=points.desc&limit=100`,
          { headers: { apikey: key, Authorization: `Bearer ${key}` } }
        );
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    }
    displayUser();
  }, []);

  return (
    <div className={styles.Container}>
      <h1 className={styles.Title}>Leaderboard</h1>
      <div className={styles.playerContainer}>
        {users.map((user, index) => (
          <div
            key={user.playerName}
            className={`${styles.playerRow} ${
              index === 0 ? styles.top1 :
              index === 1 ? styles.top2 :
              index === 2 ? styles.top3 : ""
            }`}
          >
            <span className={styles.rank}>
              {index < 3
                ? <span className={styles.rankMedal}>{MEDALS[index]}</span>
                : <span style={{ color: "#6060a0" }}>#{index + 1}</span>
              }
            </span>
            <span className={styles.playerName}>{user.playerName}</span>
            <span className={styles.playerPoints}>
              {user.points}
              <span className={styles.pointsLabel}>pts</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;