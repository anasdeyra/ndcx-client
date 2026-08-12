import { SeatData5 } from "./SeatData5";

/** Row */
export interface Row10 {
    /** AirRowNbrSimpleType|xs:string */
    Number?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** SeatData */
    SeatData?: SeatData5;
}
