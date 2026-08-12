
/**
 * seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Seat {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    boardpoint?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    offpoint?: string;
}
