import { SeatData4 } from "./SeatData4";

/** Row */
export interface Row8 {
    /** AirRowNbrSimpleType|xs:string */
    Number?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** SeatData */
    SeatData?: SeatData4;
}
