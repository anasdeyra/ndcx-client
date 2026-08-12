
/**
 * PaymentCardCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PaymentCardCriteria1 {
    /** CreditCardVendorCodeType|xs:token|pattern */
    CardTypeCode?: string;
    /** xs:string */
    IssuerIdentificationNumber?: string;
    /** xs:decimal */
    ChargeAmount?: number;
    /** PercentType|xs:decimal */
    ChargePercent?: number;
    /** CountryCodeType|CountryCodeContentType */
    CardIssuingCountryCode?: string;
}
