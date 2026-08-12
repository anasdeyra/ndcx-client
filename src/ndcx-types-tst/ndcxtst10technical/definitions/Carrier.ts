
/**
 * carrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Carrier {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    airlineCode?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    optionInfo?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    printerNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    language?: string;
}
