import { StructuredAddress6 } from "./StructuredAddress6";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Location21 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress6;
}
