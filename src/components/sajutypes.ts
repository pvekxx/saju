export type CellInput =
    | { kind: "label", value: string, sub?: string, className?: string }
    | { kind: "text", value: string, sub?: string, className?: string }
    | { kind: "tile", title: string, value: string, sub?: string, color?: string, className?: string }
    | {
        kind: "list";
        items: { main: string, sub?: string }[];
        emptyText?: string;
        className?: string;
    };

export type Overlay = {
    rowStart: number; rowEnd: number;
    colStart: number; colEnd: number;
    className?: string;
};

export type LineMap = Record<number, 1 | 2>;