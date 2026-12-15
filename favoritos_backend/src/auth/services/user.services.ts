import argon2 from "argon2"
import { insertUser } from "../repositories/user.repository.js";
import { RegisterInput } from "../schemas/auth.schema.js";

export async function registerUser(user: RegisterInput){
    const (email, password) = user
    //encriptamos el password
    const password_hash = await argon2.hash(password,
        {
            type: ,
            timeCost: 3,
            parallelism: 4
        }
    )
    insertUser(email, password_hash)
}