import { StructuredAddress2 } from "./StructuredAddress2";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Location5 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress2;
}
