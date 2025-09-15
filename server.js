const express = require ("express");
const http = require ("http");

const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");

const io = new Server(server, {
    cors: {
        origin: "*",
    }
});

io.on("connection", (socket) => {
    console.log(`User connected with id: ${socket.id}`);

    socket.on("message", (msg) => {
        console.log(`message from user ${socket.id}: ${msg}`);
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected with id: ${socket.id}`);
    });

});   


server.listen(3001, () => {
    console.log("Server started on port 3001");
})