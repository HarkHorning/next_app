import { endCookie, getSession, setAuthCookies } from "./Cookies"



export const setCookie = async (id: number, username: string, password: string): Promise<void> => {
    console.log("Testing difasndiadsnfa")
    await setAuthCookies(id, username, password)
}

export const getCookie = async () => {
    return await getSession()
}

export const getCookieId = async () => {
    const sesh = await getSession()
    return await sesh?.user?.id;
}

export const getCookieId2 = async () => {
    const sesh = await getSession()
    return await sesh;
}

export const endSession = async () => {
    await endCookie();
}