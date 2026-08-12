
/**
 * PaymentCardQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PaymentCardQualifiers1 {
    /** xs:string|maxLength,pattern */
    Type?: string;
    /** xs:string|pattern */
    IIN_Number?: string;
    /** xs:decimal */
    Amount?: number;
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
}
