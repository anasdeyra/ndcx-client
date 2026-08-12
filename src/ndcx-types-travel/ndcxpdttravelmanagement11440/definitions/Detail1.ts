import { Type } from "./Type";
import { Amounts } from "./Amounts";

/** Detail */
export interface Detail1 {
    /** Type */
    Type?: Type;
    /** IATA_CodeType|xsd:string|pattern */
    Application?: string;
    /** Amounts */
    Amounts?: Amounts;
}
