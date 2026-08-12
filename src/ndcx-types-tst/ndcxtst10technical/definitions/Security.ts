
/**
 * security
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Security {
    /** AlphaNumericString_Length1To14|xs:string|minLength,maxLength */
    identification?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    accessMode?: string;
}
