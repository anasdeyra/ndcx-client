
/**
 * PaymentCardQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PaymentCardQualifiers3 {
    /** xs:string|maxLength,pattern */
    Type?: string;
    /** xs:string|pattern */
    IIN_Number?: string;
    /** xs:decimal */
    Amount?: number;
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
}
