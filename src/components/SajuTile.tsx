import React from "react";

const SajuTile = ({ title, char, sub, color = "#000000" }:
    { title: string, char: string, sub?: string, color?: string }) => {
    const isWhite = color.toLowerCase() === "#ffffff";

    return (
        <div
            className={`aspect-square w-full rounded-xl flex flex-col leading-none p-1 justify-between
                ${color.toLowerCase() === "#ffffff" ? "border border-black" : ""}
                `}
            style={{
                background: color,
                color: isWhite ? "#000000" : "#ffffff"
            }}
        >
            <div className="text-[clamp(7px,2.23vw,10px)] ">{title}</div>
            <div className="text-[clamp(18px,7.14vw,32px)] ">{char}</div>
            <div className="text-[clamp(7px,2.23vw,10px)] ">{sub}</div>
        </div>
    );
};

export default SajuTile;