BEGIN;

CREATE TABLE users(
    id UUID primary key DEFAULT gen_random_uuid(),
    email varchar(254) NOT NULL,
    password_hash TEXT NOT NULL,

    CONSTRAINT users_email_uniq UNIQUE(email)
);

CREATE TABLE favoritos(
    id UUID primaty key DEFAULT gen_random_uuid(),
    titulo varchar(100) NOT NULL,
    url varchar(2048) NOT NULL CHECK (btrim(titulo) <> ''),
    descripcion varchar(1000) NOT NULL DEFAULT ''
    user_id UUID NOT NULL REFERENCES users(id)
);

COMMIT;