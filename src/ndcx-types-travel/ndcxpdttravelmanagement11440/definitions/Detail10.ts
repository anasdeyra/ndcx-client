import { Type16 } from "./Type16";
import { Amounts3 } from "./Amounts3";

/** Detail */
export interface Detail10 {
    /** Type */
    Type?: Type16;
    /** IATA_CodeType|xs:string|pattern */
    Application?: string;
    /** Amounts */
    Amounts?: Amounts3;
}
