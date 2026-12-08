/**
 * A flat color: `[red, green, blue, hex, name]`.
 */
declare type FlatColor = [number, number, number, string, string];

declare interface FlatColorNames {
    turquoise: string;
    emerland: string;
    peterRiver: string;
    amethyst: string;
    wetAsphalt: string;
    greenSea: string;
    nephritis: string;
    belizeHole: string;
    wisteria: string;
    midnightBlue: string;
    sunFlower: string;
    carrot: string;
    alizarin: string;
    clouds: string;
    concrete: string;
    orange: string;
    pumpkin: string;
    pomegranate: string;
    silver: string;
    asbestos: string;
}

declare function FlatColors(): FlatColor;
declare function FlatColors(hex: string): FlatColor;
declare function FlatColors(rgb: [number, number, number] | number[]): FlatColor;
declare function FlatColors(r: number, g: number, b: number): FlatColor;

declare namespace FlatColors {
    type Color = FlatColor;
    type ColorNames = FlatColorNames;

    function toRgb(hex: string): [number, number, number] | null;
    function fromString(str: string): FlatColor;

    const colors: FlatColor[];
    const _: FlatColorNames;
}

export = FlatColors;
