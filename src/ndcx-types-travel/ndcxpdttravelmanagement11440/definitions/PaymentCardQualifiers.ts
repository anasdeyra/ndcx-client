
/**
 * PaymentCardQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaymentCardQualifiers {
    /** xsd:string|maxLength,pattern */
    Type?: string;
    /** xsd:string|pattern */
    IIN_Number?: string;
    /** xsd:decimal */
    Amount?: number;
    /** CurrencySimpleType|xsd:string|pattern */
    CurrCode?: string;
}
