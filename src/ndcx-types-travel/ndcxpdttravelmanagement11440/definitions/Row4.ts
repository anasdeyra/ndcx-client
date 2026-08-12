import { SeatData2 } from "./SeatData2";

/** Row */
export interface Row4 {
    /** AirRowNbrSimpleType|xs:string */
    Number?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** SeatData */
    SeatData?: SeatData2;
}
