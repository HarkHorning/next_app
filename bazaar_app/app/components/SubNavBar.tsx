import { CatagoryInterface } from "../types/catagoryInterface"

export default function SubNavBar() {

    const selectCatagory = (id: number) => {
        alert(id) // temporary
    }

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
        <ul className="w-full flex gap-1 justify-around pt-7 overflow-x-hidden">
            {catagories.map((catagory) => (
                <button 
                onClick={() => selectCatagory(catagory.catagoryId)}
                key={catagory.catagoryId}
                className="px-2.5 py-1 border-none rounded-sm bg-gray-200 text-sm"
                >
                    {catagory.catagoryName}
                </button>
            ))}
        </ul>
    )
}