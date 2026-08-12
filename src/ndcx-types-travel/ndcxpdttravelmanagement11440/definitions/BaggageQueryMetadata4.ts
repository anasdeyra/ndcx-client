import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * BaggageQueryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface BaggageQueryMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    TicketIssuePlace?: string;
    /** CountrySimpleType|xs:string|pattern */
    TicketIssueCountry?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** xs:decimal */
    TotalPrice?: number;
}
