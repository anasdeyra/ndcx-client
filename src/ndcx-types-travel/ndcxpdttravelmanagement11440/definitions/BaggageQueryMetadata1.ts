import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * BaggageQueryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface BaggageQueryMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    TicketIssuePlace?: string;
    /** CountrySimpleType|xs:string|pattern */
    TicketIssueCountry?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** xs:decimal */
    TotalPrice?: number;
}
