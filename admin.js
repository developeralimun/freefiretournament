import { db } from './firebase.js';
import { ref, push } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

const form = document.getElementById("teamForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const teamName = document.getElementById("teamName").value;
  const wwcd = parseInt(document.getElementById("wwcd").value);
  const placePts = parseInt(document.getElementById("placePts").value);
  const killPts = parseInt(document.getElementById("killPts").value);
  const totalPts = placePts + killPts;

  push(ref(db, "teams"), {
    teamName,
    wwcd,
    placePts,
    killPts,
    totalPts
  });

  form.reset();
  alert("Team Added Successfully!");
});
