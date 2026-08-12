
/**
 * addProductDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface AddProductDetail1 {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    lastSeatAvailable?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    levelOfAccess?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    electronicTicketing?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    operationalSuffix?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    productDetailQualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    flightCharacteristic?: Array<string>;
}
