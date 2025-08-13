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
            className="text-3xl font-light m-0 p-0" style={{lineHeight: '1.87rem'}}
            >BAZAAR</Link>
        </div>
    );
}