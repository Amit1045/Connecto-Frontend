import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
    const data = [
        "Amit", "Gaurav", "rahul", "nehal", "ajay", "rohan", "madan", "saurav", "malik", "mohan", "sohan",
        "asd", "sohan", "asd", "sohan", "asd", "sohan", "asd", "sohan", "asd", "sohan", "asd",
        "sohan", "asd", "sohan", "asd", "sohan", "asd", "sohan", "asd"
    ];

    return (
        <div className="bg-gray-200 text-black w-52 h-[90vh] p-4 overflow-y-auto rounded-md shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-center">Users</h2>
            {data.map((item, index) => (
                <Link  to={'/chatpage'} >
                <div key={index}
                    className="py-2 px-3 mb-2 bg-gray-300 rounded hover:bg-lime-500 hover:text-gray-900 cursor-pointer transition-colors">
                <button >
                    {item}
                </button>
                 </div>
                </Link>
            ))}
        </div>
    );
}

export default Sidebar;
