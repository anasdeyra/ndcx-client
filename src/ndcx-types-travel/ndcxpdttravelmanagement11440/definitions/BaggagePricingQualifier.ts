
/**
 * BaggagePricingQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggagePricingQualifier {
    /** IATA_CodeType|xsd:string|pattern */
    BaggageOption?: Array<string>;
    /** IATA_CodeType|xsd:string|pattern */
    RequestAction?: string;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    OptionalCharges?: string;
}
