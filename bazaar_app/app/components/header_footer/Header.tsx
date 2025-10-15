import Link from "next/link";


export default function Header() {


    return (
        <div>
            {/* <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
            /> */}

            <Link 
            href={'/'} 
            className="text-3xl font-medium m-0 p-0 bg-gradient-to-r from-blue-600 via-green-500 to-red-400 inline-block text-transparent bg-clip-text" style={{lineHeight: '1.87rem'}}
            >BAZAAR.</Link>
        </div>
    );
}