import { jwtVerify, SignJWT } from "jose";
// import { cookies } from "next/headers";
// import * as crypto from 'crypto';


const SECRET_KEY = "Secret"; // make env
// const SECRET_KEY = process.env.ENCRYPTION_KEY as string;
const key = new TextEncoder().encode(SECRET_KEY);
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

// const algorithm = 'aes-256-cbc';

// export function encryptPWD(text: string): { iv: string, encryptedData: string } {
//     const iv = crypto.randomBytes(16); // Generate a new IV for each encryption
//     const cipher = crypto.createCipheriv(algorithm, Buffer.from(secretKey, 'hex'), iv);
//     let encrypted = cipher.update(text, 'utf-8', 'hex');
//     encrypted += cipher.final('hex');
//     return { iv: iv.toString('hex'), encryptedData: encrypted };
// }

//   export function encryptPassword(password: string): string {
//     const encrypted = crypto.AES.encrypt(password, SECRET_KEY).toString();
//     return encrypted;
//   }
