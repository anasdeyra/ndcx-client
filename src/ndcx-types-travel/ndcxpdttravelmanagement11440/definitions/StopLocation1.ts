import { Equipment1 } from "./Equipment1";

/**
 * StopLocation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface StopLocation1 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:date */
    ArrivalDate?: Date;
    /** TimeSimpleType|xs:string|length,pattern */
    ArrivalTime?: string;
    /** xs:date */
    DepartureDate?: Date;
    /** TimeSimpleType|xs:string|length,pattern */
    DepartureTime?: string;
    /** Equipment */
    Equipment?: Equipment1;
    /** xs:duration */
    GroundTime?: string;
}
