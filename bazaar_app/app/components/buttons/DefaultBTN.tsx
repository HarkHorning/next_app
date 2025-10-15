import type { DefaultBTNInter } from "@/app/types/componentInter/DefaultBTNInter";

const DefaultBTN: React.FC<DefaultBTNInter> = ({
    btnText,
    clickedFun,
    disabled,
    style
}) => {

    return (
        <button
            onClick={clickedFun}
            disabled={disabled}
            className={`border rounded-sm px-2 font-semibold hover:text-gray-500 hover:border-gray-200 ${style}`}
                >
            {btnText}
        </button>
    )
}

export default DefaultBTN;