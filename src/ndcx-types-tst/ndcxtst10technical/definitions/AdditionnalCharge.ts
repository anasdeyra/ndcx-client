
/**
 * additionnalCharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AdditionnalCharge {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
}
