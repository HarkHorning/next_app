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
                >
            {btnText}
        </button>
    )
}

export default DefaultBTN;