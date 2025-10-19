"use server"

import { cookies } from "next/headers";
import { decryptCookie, encryptCookie } from "./Encryption";
import { NextRequest, NextResponse } from "next/server";
import { JWTPayload } from "jose";


export async function setAuthCookies(id: number, username: string, password: string) {

    // const session = await getSession();

    const user = {
        id: id,
        username: username,
        password: password
    };
    const expires: Date = new Date(Date.now() + 1800 * 1000);

    // const sessionString = JSON.stringify(session, null, 2);
    const session = await encryptCookie({user, expires});

    (await cookies()).set('session', session, {expires, httpOnly: true})

    // return "true";
}

export async function getSession() {

    const session = (await cookies()).get("session")?.value;
    if (!session) return null;
    const wholeCookie: JWTPayload = await decryptCookie(session)
    const user = wholeCookie.user;
    return user;
}

export async function updateSession(request: NextRequest) {
    const session = request.cookies.get('session')?.value;
    if (!session) return;

    const parsed = await decryptCookie(session);
    parsed.expires = new Date(Date.now() + 1800 * 1000);
    const res = NextResponse.next();
    res.cookies.set({
        name: 'session',
        value: await encryptCookie(parsed),
        httpOnly: true,
        // expires: parsed.expires
    });
    
    return res;
}

export async function endCookie() {
    (await cookies()).set('session', '', {expires: new Date(0)})
}