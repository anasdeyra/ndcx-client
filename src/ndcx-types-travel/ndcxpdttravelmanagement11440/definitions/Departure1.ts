import { Terminal2 } from "./Terminal2";

/** Departure */
export interface Departure1 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** xs:date */
    Date?: Date;
    /** TimeSimpleType|xs:string|length,pattern */
    Time?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    AirportName?: string;
    /** Terminal */
    Terminal?: Terminal2;
}
