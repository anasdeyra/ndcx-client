
/**
 * roomRateIdentifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RoomRateIdentifier {
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    roomType?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    ratePlanCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    rateCategoryCode?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    rateQualifiedIndic?: string;
}
