
/**
 * pos
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Pos {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    classification?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    crs?: string;
    /** AlphaString_Length2To2|xs:string|minLength,maxLength */
    pointOfSaleCountry?: string;
}
