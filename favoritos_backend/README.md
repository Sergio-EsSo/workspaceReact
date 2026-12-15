## Iniciar node
npm init -y

## Instalar la dependencia de express
npm i express

## Instalar la dependencia de typescript
npm i -D typescript tsx @types/express @types/node

## Añadimos los scripts de ejecucion
```
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
```

## Añadimos dependencias
npm i pg
npm i -D --safe-dev @types/pg
npm i -D @types/pg

## Algo
npm i argon2
npm i zod