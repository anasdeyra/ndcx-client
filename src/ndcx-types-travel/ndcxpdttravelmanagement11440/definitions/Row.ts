import { SeatData } from "./SeatData";

/** Row */
export interface Row {
    /** AirRowNbrSimpleType|xsd:string */
    Number?: string;
    /** IATA_CodeType|xsd:string|pattern */
    Type?: string;
    /** SeatData */
    SeatData?: SeatData;
}
