
/**
 * override
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Override {
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    baseFare?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    totalFare?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    equivalentFare?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    taxAmount?: Array<string>;
}
