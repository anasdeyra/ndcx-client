import { AugmentationPoint } from "./AugmentationPoint";

/**
 * BaggageQueryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggageQueryMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    TicketIssuePlace?: string;
    /** CountrySimpleType|xsd:string|pattern */
    TicketIssueCountry?: string;
    /** xsd:positiveInteger */
    PassengerCount?: string;
    /** xsd:decimal */
    TotalPrice?: number;
}
