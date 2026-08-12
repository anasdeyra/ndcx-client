import { SeatData3 } from "./SeatData3";

/** Row */
export interface Row6 {
    /** AirRowNbrSimpleType|xs:string */
    Number?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** SeatData */
    SeatData?: SeatData3;
}
