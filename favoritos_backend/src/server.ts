//console.log("funciona!!!")
import { app } from './apps.js'
import { pool } from './db/postgres.js'
const port = 3000
// API RESTFull

try{
    await pool.query('SELECT 1')
    console.log('Conexion con postgres correcta')
}catch(error){
    const msg = error instanceof Error ? error.message: "Error desconocido"
    console.error('No se puede conectar con postgres ', msg)
    await pool.end()
    process.exit(1)
}

app.listen(port, () =>{
    console.log("El servidor se encendio en el puerto "+port)
})