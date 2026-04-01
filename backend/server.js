const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In a real system this would come from machine telemetry.
function getRandomSignalStatus() {
  return Math.random() < 0.5 ? "OK" : "ERROR";
}
let currentStatus = "ERROR"; // ⭐ 상태 변수 추가
app.get("/api/signal", function (req, res) {
  /*res.json({
    status: getRandomSignalStatus()
  });*/
  res.json({ status: currentStatus  });
});
// ⭐ 핵심 (이거 없어서 지금 안됨)
app.post("/api/ack", (req, res) => {
  console.log("ACK 요청 들어옴");

  currentStatus = "OK";

  res.json({ success: true });
});
console.log("currentStatus+++",currentStatus);
app.listen(PORT, function () {
  console.log("Smart factory signal API running on port " + PORT);
});
