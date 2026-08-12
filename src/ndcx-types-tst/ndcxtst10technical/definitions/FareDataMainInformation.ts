
/**
 * fareDataMainInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FareDataMainInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fareDataQualifier?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    fareAmount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fareCurrency?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    fareLocation?: string;
}
