
/**
 * Encoding
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Encoding {
    /** IATA_CodeType|xsd:string|pattern */
    RFIC?: string;
    /** IATA_CodeType|xsd:string|pattern */
    Type?: string;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code?: string;
    /** xsd:string */
    SubCode?: string;
}
