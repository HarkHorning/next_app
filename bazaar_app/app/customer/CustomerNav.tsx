import Link from "next/link";


export default function CustomerNav() {

    return (
        
        <div className="w-full flex justify-end gap-2">

            <Link 
                href="/customer/signup" 
                className="py-0.5 px-2 border rounded-sm">
                    Edit profile</Link>

            <Link 
                href="/customer/login" 
                className="py-0.5 px-2 pr-2 border rounded-sm">
                    Login</Link>

            <Link 
                href="/customer/signup" 
                className="py-0.5 px-2 border rounded-sm">
                    Sign up</Link>

        </div>
    )
}