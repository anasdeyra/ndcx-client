
/**
 * communication
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Communication {
    /** AlphaNumericString_Length1To512|xs:string|minLength,maxLength */
    urlAddress?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    urlType?: string;
}
