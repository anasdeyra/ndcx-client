import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * BaggageQueryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface BaggageQueryMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    TicketIssuePlace?: string;
    /** CountrySimpleType|xs:string|pattern */
    TicketIssueCountry?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** xs:decimal */
    TotalPrice?: number;
}
