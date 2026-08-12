import { SeatData1 } from "./SeatData1";

/** Row */
export interface Row2 {
    /** AirRowNbrSimpleType|xs:string */
    Number?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** SeatData */
    SeatData?: SeatData1;
}
