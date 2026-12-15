import pg from 'pg'

export const pool = new pg.Pool(
    {
        connectionString: 'postgresql://postgres:Ad2345@localhost:5433/favoritos',
        connectionTimeoutMillis: 5000
    }
)
pool.on('error',
    (error)=> console.error('Fallo al conectarse a la bd', error)
)