// import { CatagoryInterface } from "../types/catagoryInterface"

import { CatagoryInterface } from "@/app/types/modelInter/catagoryInterface"


export default async function SubNavBar() {

    // const selectCatagory = (id: number) => {
    //     alert(id) // temporary
    // }

    // make this an array of links passed with id of catagory

    const catagories: CatagoryInterface[] = [
        {catagoryId: 1, catagoryName: "Weapons"},
        {catagoryId: 2, catagoryName: "Food"},
        {catagoryId: 3, catagoryName: "Reading"},
        {catagoryId: 4, catagoryName: "Clothes"},
        {catagoryId: 5, catagoryName: "Potatoes"},
        {catagoryId: 6, catagoryName: "Cleaning"},
        {catagoryId: 7, catagoryName: "Posters"},
        {catagoryId: 8, catagoryName: "School"},
        {catagoryId: 9, catagoryName: "Tools"},
        {catagoryId: 10, catagoryName: "Coffee"}
    ]

    return (
        <ul className="w-full flex gap-1 overflow-x-hidden py-2">
            {catagories.map((catagory) => (
                <button 
                // onClick={() => selectCatagory(catagory.catagoryId)}
                key={catagory.catagoryId}
                className="w-full rounded-sm py-1.5 text-sm text-foreground hover:bg-background hover:shadow-none shadow-md bg-gray-100/30 font-semibold"
                >
                    {catagory.catagoryName}
                </button>
            ))}
        </ul>
    )
}