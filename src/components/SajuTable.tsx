import React from "react";
import SajuTile from "./SajuTile";

export type CellInput =
    | { kind: "label"; value: string; sub?: string; className?: string }
    | { kind: "text"; value: string; sub?: string; className?: string }
    | { kind: "tile"; value: string; sub?: string; color?: string; title?: string; className?: string }
    | {
        kind: "list";
        items: { main: string; sub?: string }[];
        emptyText?: string;
        className?: string;
    };

export type LineIndex = number;
export type MaskRect = { rowStart: number; rowEnd: number; colStart: number; colEnd: number; className?: string };

type Props = {
    data: CellInput[][];
    maskRects?: MaskRect[];
    thinV?: number[];
    thinH?: number[];
    thinClass?: string;
};
const SajuTable: React.FC<Props> = ({
    data,
    maskRects = [],
    thinV = [],
    thinH = [],
}) => {
    const rows = data.length;
    const cols = data[0]?.length ?? 0;
    const thinVSet = new Set(thinV);
    const thinHSet = new Set(thinH);

    const borderClass = (r: number, c: number) => {
        const parts: string[] = [];
        // 세로선
        if (c > 0) {
            if (thinVSet.has(c)) {
                parts.push("border-l", "border-l-gray-300");
            } else {
                parts.push("border-l-2", "border-l-black");
            }
        }
        // 가로선
        if (r > 0) {
            if (thinHSet.has(r)) {
                parts.push("border-t", "border-t-gray-300");
            } else {
                parts.push("border-t-2", "border-t-black");
            }
        }
        // 외곽 (오른쪽/아래만)
        if (c === cols - 1) parts.push("border-r-2", "border-r-black");
        if (r === rows - 1) parts.push("border-b-2", "border-b-black");

        return parts.join(" ");
    };

    const maskClass = (r: number, c: number) => {
        const m = maskRects.find(
            (m) => r >= m.rowStart && r <= m.rowEnd && c >= m.colStart && c <= m.colEnd
        );
        return m ? (m.className ?? "bg-[#ffffff]") : "";
    };

    return (
        <div className="px-3">
            <div
                className={`grid text-black`}
                style={{ gridTemplateColumns: `0.8fr repeat(${cols - 1}, 1fr)` }}
            >
                {data.flatMap((row, r) =>
                    row.map((cell, c) => (
                        <div
                            key={`${r}-${c}`}
                            className={`flex items-center justify-center p-1.5 text-center ${borderClass(r, c)} ${maskClass(r, c)} ${cell.className ?? ""}`}
                        >
                            {cell.kind === "label" && (
                                <div className="leading-none">
                                    <div className="text-[clamp(10px,3.2vw,14px)] font-semibold">{cell.value}</div>
                                    {cell.sub && (
                                        <div className="text-[clamp(7px,2.23vw,10px)]">{cell.sub}</div>
                                    )}
                                </div>
                            )}

                            {cell.kind === "text" && (
                                <div className="leading-none">
                                    <div
                                        className={`${r === 0 ? "text-[clamp(18px,5.8vw,26px)]" : "text-[clamp(12px,4.02vw,18px)]"} font-semibold`}
                                    >
                                        {cell.value}
                                    </div>
                                    {cell.sub && (
                                        <div className="mt-0.5 text-[clamp(8px,2.68vw,12px)]">
                                            ({cell.sub})
                                        </div>
                                    )}
                                </div>
                            )}

                            {cell.kind === "tile" && (
                                <SajuTile
                                    title={cell.title ?? ""}
                                    char={cell.value}
                                    sub={cell.sub}
                                    color={cell.color}
                                />
                            )}

                            {cell.kind === "list" && (
                                <div className="flex flex-col items-center gap-3 leading-none">
                                    {((cell.items?.length ?? 0) > 0 ? cell.items : [{ main: cell.emptyText ?? "(없음)" }]).map((it, idx) => (
                                        <div key={idx}>
                                            <div className={
                                                it.main === "(없음)"
                                                    ? "text-[clamp(8px,2.68vw,12px)]"
                                                    : "text-[clamp(12px,4vw,18px)] font-semibold"
                                            }>{it.main}</div>
                                            {it.sub && <div className="text-[clamp(8px,2.68vw,12px)]">({it.sub})</div>}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SajuTable;