import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * BaggageQueryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface BaggageQueryMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    TicketIssuePlace?: string;
    /** CountrySimpleType|xs:string|pattern */
    TicketIssueCountry?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** xs:decimal */
    TotalPrice?: number;
}
