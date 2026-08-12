import { Terminal3 } from "./Terminal3";

/**
 * Arrival
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Arrival2 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** xs:date */
    Date?: Date;
    /** TimeSimpleType|xs:string|length,pattern */
    Time?: string;
    /** xs:long */
    ChangeOfDay?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    AirportName?: string;
    /** Terminal */
    Terminal?: Terminal3;
}
