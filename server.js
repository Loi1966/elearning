const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// Serve trang HTML
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Lắng nghe kết nối WebSocket
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Nhận message từ client
  socket.on("chat message", (msg) => {
    io.emit("chat message", msg); // gửi đến tất cả client
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

http.listen(3000, () => console.log("Server chạy tại http://localhost:3000"));
