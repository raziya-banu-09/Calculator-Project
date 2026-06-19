import React, { useState } from "react";

const Calculator = () => {

    const [input, setInput] = useState("");

    const handleClick = (e) => {
    const value = e.target.innerText;

    if (value === "AC") {
        setInput("");
    } 
    else if (value === "DEL") {
        setInput(input.slice(0, -1));
    } 
    else if (value === "=") {
        try {
            setInput(eval(input).toString());
        } 
        catch {
            setInput("Error");
        }
    } 
    else {
        if (input === "Error") {
            setInput(value);
        } 
        else {
            setInput(input + value);
        }        
    }
};

    const btnStyle =
        "h-14 rounded-xl font-semibold text-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-md";

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-200 to-slate-400 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-5">

                <h1 className="text-center text-2xl font-bold text-gray-700 mb-4">
                    Calculator
                </h1>

                <input
                    type="text"
                    value={input}
                    readOnly
                    placeholder="0"
                    className="w-full h-20 bg-slate-100 rounded-2xl text-right text-3xl font-semibold px-4 mb-5 outline-none border-2 border-slate-200"
                />

                <div className="grid grid-cols-4 gap-3">

                    <button onClick={handleClick}
                        className={`${btnStyle} col-span-2 bg-red-500 text-white hover:bg-red-600`}
>
                        AC
                    </button>

                    <button onClick={handleClick}
                        className={`${btnStyle} bg-orange-500 text-white hover:bg-orange-600`}
                    >
                        DEL
                    </button>

                    <button onClick={handleClick}
                        className={`${btnStyle} bg-blue-500 text-white hover:bg-blue-600`}
                    >
                        +
                    </button>

                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        7
                    </button>
                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        8
                    </button>
                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        9
                    </button>

                    <button
                        onClick={handleClick}
                        className={`${btnStyle} bg-blue-500 text-white hover:bg-blue-600`}
                    >
                        /
                    </button>

                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        4
                    </button>
                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        5
                    </button>
                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        6
                    </button>

                    <button
                        onClick={handleClick}
                        className={`${btnStyle} bg-blue-500 text-white hover:bg-blue-600`}
                    >
                        *
                    </button>

                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        1
                    </button>
                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        2
                    </button>
                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        3
                    </button>

                    <button
                        onClick={handleClick}
                        className={`${btnStyle} bg-blue-500 text-white hover:bg-blue-600`}
                    >
                        -
                    </button>

                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        .
                    </button>

                    <button onClick={handleClick} className={`${btnStyle} bg-gray-100`}>
                        0
                    </button>

                    <button
                        onClick={handleClick}
                        className={`${btnStyle} col-span-2 bg-green-500 text-white hover:bg-green-600`}
                    >
                        =
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Calculator;