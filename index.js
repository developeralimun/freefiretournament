import { db } from './firebase.js';
import { ref, onValue } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

const leaderboardBody = document.querySelector("#leaderboard tbody");

function renderLeaderboard(data) {
  leaderboardBody.innerHTML = "";

  data.sort((a, b) => b.totalPts - a.totalPts);

  data.forEach((team, index) => {
    let rankSymbol = index + 1;
    if (index === 0) rankSymbol = "🥇";
    else if (index === 1) rankSymbol = "🥈";
    else if (index === 2) rankSymbol = "🥉";
    else if (index === 3) rankSymbol = "🏅";

    const row = `
      <tr>
        <td>${rankSymbol}</td>
        <td>${team.teamName}</td>
        <td>${team.wwcd}</td>
        <td>${team.placePts}</td>
        <td>${team.killPts}</td>
        <td>${team.totalPts}</td>
      </tr>
    `;
    leaderboardBody.innerHTML += row;
  });
}

const teamsRef = ref(db, "teams");
onValue(teamsRef, (snapshot) => {
  const teams = [];
  snapshot.forEach(child => {
    teams.push(child.val());
  });
  renderLeaderboard(teams);
});
