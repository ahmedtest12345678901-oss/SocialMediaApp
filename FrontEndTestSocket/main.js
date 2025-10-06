
const clientIo = io("http://localhost:3000");

clientIo.on("connect", () => {
    console.log(" client connected:", clientIo.id);

    localStorage.setItem("socketId", clientIo.id);

    clientIo.emit("sayHi", { socketId: clientIo.id });
});

clientIo.on("sayHiBack", (data) => {
    console.log("hi from front-End", data);
});

clientIo.on("disconnect", () => {
    console.log("client disconnected");
});

