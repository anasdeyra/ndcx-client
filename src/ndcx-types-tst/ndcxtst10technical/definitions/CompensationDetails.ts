
/**
 * compensationDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CompensationDetails {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    form?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: string;
}
