import { Terminal } from "./Terminal";

/** Departure */
export interface Departure {
    /** AirportCitySimpleType|xsd:string|length */
    AirportCode?: string;
    /** xsd:date */
    Date?: Date;
    /** TimeSimpleType|xsd:string|length,pattern */
    Time?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    AirportName?: string;
    /** Terminal */
    Terminal?: Terminal;
}
