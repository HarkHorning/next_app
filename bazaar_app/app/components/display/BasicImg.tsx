
import { StrPassInterface } from "@/app/types/functionalInter/StrPassInterface";

const BasicImg: React.FC<StrPassInterface> = ({str}) => {

    return (
        <>
            <img 
                src={`${str}`} 
                alt="  Avatar"
                className="w-72 h-72 bg-amber-200 rounded-sm" />
        </>
    )
}

export default BasicImg;