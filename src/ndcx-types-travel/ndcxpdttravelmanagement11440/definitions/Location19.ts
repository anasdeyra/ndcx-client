import { StructuredAddress5 } from "./StructuredAddress5";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Location19 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress5;
}
