
/**
 * priceDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PriceDetails1 {
    /** NumericDecimal_Length1To18|xs:decimal */
    priceAmount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    priceQualifier?: string;
}
