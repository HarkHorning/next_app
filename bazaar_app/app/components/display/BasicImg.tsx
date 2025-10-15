
import Image from "next/image";

interface ImageInterface {
    url: string
    alt: string
    style: string
    wid: number
    hei: number
}

const BasicImg: React.FC<ImageInterface> = ({url, alt, style, wid, hei}) => {

    return (
        <>
            <Image 
                src={`${url}`} width={wid} height={hei} 
                alt={`${alt}`}
                className={` bg-amber-200 rounded-sm ${style} `} />
        </>
    )
}

export default BasicImg;