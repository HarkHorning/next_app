import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const secretKey = "Secret"; // make env
const key = new TextEncoder().encode(secretKey);
const algorithStr: string = 'HS256';

export async function encryptCookie(payload: any) {
    return await new SignJWT(payload)
    .setProtectedHeader({ alg: algorithStr})
    .setIssuedAt()
    .setExpirationTime('10 seconds from now')
    .sign(key);
}

export async function decryptCookie(input: string) {
    const {payload} = await jwtVerify(input, key, { algorithms: [algorithStr],});
    return payload;
}

export async function setAuthCookies(formData: FormData) {

    const user = {
        // id: formData.get('id'),
        id: "2",
        // username: formData.get('username')
    };
    const expires: Date = new Date(Date.now() + 10 * 1000);
    const session = {user, expires};

    (await cookies()).set('session', session, {expires, httpOnly: true})
}