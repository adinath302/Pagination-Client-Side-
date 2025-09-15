import React, { useState } from 'react'
const names = [
    { name: "Emily Smith" },
    { name: "James Johnson" },
    { name: "Olivia Williams" },
    { name: "Liam Brown" },
    { name: "Sophia Jones" },
    { name: "Noah Garcia" },
    { name: "Ava Miller" },
    { name: "Oliver Davis" },
    { name: "Isabella Rodriguez" },
    { name: "Mason Wilson" },
    { name: "Charlotte Martinez" },
    { name: "Elijah Anderson" },
    { name: "Amelia Thomas" },
    { name: "Benjamin Hernandez" },
    { name: "Mia Moore" },
    { name: "Lucas Taylor" },
    { name: "Harper Lee" },
    { name: "Jackson Perez" },
    { name: "Evelyn Gonzalez" },
    { name: "Aiden Scott" },
    { name: "Abigail King" },
    { name: "Logan Wright" },
    { name: "Sofia Green" },
    { name: "Caleb Hall" },
    { name: "Aria Baker" },
    { name: "Henry Adams" },
    { name: "Ella Nelson" },
    { name: "Sebastian Carter" },
    { name: "Chloe Mitchell" },
    { name: "Samuel Roberts" },
    { name: "Scarlett Campbell" },
    { name: "Daniel Phillips" },
    { name: "Grace Evans" },
    { name: "Jack Turner" },
    { name: "Zoey Parker" },
    { name: "Joseph Collins" },
    { name: "Madison Stewart" },
    { name: "David Sanchez" },
    { name: "Lily Morris" },
    { name: "Gabriel Rogers" },
    { name: "Eleanor Cox" },
    { name: "Matthew Ward" },
    { name: "Penelope Rivera" },
    { name: "Wyatt Peterson" },
    { name: "Layla Cook" },
    { name: "Julian Gray" },
    { name: "Victoria Bell" },
    { name: "Owen Foster" },
    { name: "Riley Russell" },
    { name: "Luke Ramirez" }
];

const NPagination = () => {

    const [CurrentPage, setCurrentPage] = useState(1);
    const ItemsPerPage = 5;

    const start = (CurrentPage - 1) * ItemsPerPage;
    const end = start + ItemsPerPage;
    const CurrentItems = names.slice(start, end);
    
    const TotalPageNumer = Math.ceil(names.length / ItemsPerPage); // 10 pages of number

    const PageNumbers = Array.from({ length: TotalPageNumer }, (_, i) => i + 1); // to create Array of "Total page numbers" 

    return (
        <div className='flex flex-col h-[100vh]'>
            <ul className='p-2 flex'>
                {
                    CurrentItems.map((item, index) => (
                        <li className='border rounded-md py-1 px-2 items-center flex justify-center' key={index}>{item.name}</li>
                    ))
                }
            </ul>
            <div className='h-full items-baseline-last flex justify-center mb-5'>
                {
                    PageNumbers.map((num) => (
                        <div key={num}>
                            <button className={`font-bold shadow-xl border px-2 py-1  cursor-pointer rounded ${CurrentPage === num ? "bg-blue-500" : ""}`} onClick={() => setCurrentPage(num)}>
                                {num}
                            </button>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default NPagination