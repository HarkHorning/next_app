"use client"

import React, { useState } from "react";

const ItemsFilter: React.FC = () => {

    const [min, setMin] = useState<number>(0)
    const [max, setMax] = useState<number>(500)

    return (
        <div className="bg-white h-full rounded-md flex flex-col py-6 px-4 gap-3">

            <h1 className="text-md font-bold text-gray-500">Apply Filters</h1>

            <div className="flex flex-col">

                <h1 className="text-sm font-bold">Price</h1>

                <form action="" className="flex flex-col ">

                    <div className="flex gap-2">

                        <label htmlFor="min" className="text-sm">From</label>
                        <input 
                            type="number" 
                            value={min}
                            onChange={(event) => {setMin(Number(event.target.value))}}
                            name="min" 
                            id="min" 
                            placeholder="Min" 
                            className="max-w-16 text-lg" />

                        <label htmlFor="max" className="text-sm">To</label>
                        <input 
                            type="number" 
                            value={max}
                            onChange={(event) => {setMax(Number(event.target.value))}}
                            name="max" 
                            id="max" 
                            placeholder="Max" 
                            className="max-w-16 text-lg" />

                    </div>

                </form>

            </div>

            <div className="flex flex-col">

                <h1 className="text-sm font-bold">Rating</h1>

                <div className="flex flex-col text-2xl">

                    <a className="text-yellow-300" href="">★★★★☆</a>
                </div>

            </div>

            <div className="flex flex-col gap-1">

                <h1 className="text-sm font-bold">Category</h1>

                <div className="flex flex-col text-md">

                    <select name="" id="">
                        <option className="text-sm">Clothing</option>
                        <option className="text-sm">Footware</option>
                        <option className="text-sm">Food</option>
                        <option className="text-sm">Books</option>
                    </select>
                </div>

            </div>

            <div className="flex gap-4">

                <button type="submit" className="border rounded-2xl font-medium px-2 hover:text-gray-500 w-min">Filter</button>

                <button className="text-md font-medium">Clear filters</button>

            </div>

        </div>
    )
}

export default ItemsFilter;