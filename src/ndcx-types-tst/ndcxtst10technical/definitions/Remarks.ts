
/**
 * remarks
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Remarks {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    category?: string;
    /** AlphaNumericString_Length1To127|xs:string|minLength,maxLength */
    freetext?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    providerType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    officeId?: Array<string>;
}
