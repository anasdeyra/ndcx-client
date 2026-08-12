
/**
 * tariffInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TariffInformation {
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    rateIdentifier?: string;
    /** NumericDecimal_Length1To30|xs:decimal */
    unitaryAmount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    tariffQualifier?: string;
    /** NumericDecimal_Length1To20|xs:decimal */
    totalAmount?: number;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    quantity?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    tariffStatus?: string;
}
