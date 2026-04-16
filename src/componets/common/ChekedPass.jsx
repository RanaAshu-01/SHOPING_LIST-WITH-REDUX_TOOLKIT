import React from 'react'

const ChekedPass = () => {
    return (
        <div className="absolute top-3 right-10 bg-green-800 text-white rounded-full p-1 animate-pop">
            <svg width="10" height="10" viewBox="0 0 24 24">
                <path
                    d="M5 13l4 4L19 7"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="tick-path"
                />
            </svg>
        </div>
    )
}

export default ChekedPass