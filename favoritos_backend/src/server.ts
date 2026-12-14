console.log("funciona!!!")

import { app } from './apps'

const port = 3000

// API RESTFull

app.listen(port, () =>{
    console.log("El servidor se encendio en el puerto "+port)
})