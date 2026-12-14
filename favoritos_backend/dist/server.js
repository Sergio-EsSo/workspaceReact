"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("funciona!!!");
const apps_1 = require("./apps");
const port = 3000;
// API RESTFull
apps_1.app.listen(port, () => {
    console.log("El servidor se encendio en el puerto " + port);
});
