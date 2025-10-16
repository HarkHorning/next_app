import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const secretKey = "Secret"; // make env
const key = new TextEncoder().encode(secretKey);
const algorithStr: string = 'HS256';

export async function encryptCookie(payload: any) {
    return await new SignJWT(payload)
    .setProtectedHeader({ alg: algorithStr})
    .setIssuedAt()
    .setExpirationTime('30 minutes from now')
    .sign(key);
}

export async function decryptCookie(input: string) {
    const {payload} = await jwtVerify(input, key, { algorithms: [algorithStr],});
    return payload;
}