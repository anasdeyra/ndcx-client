
/**
 * productDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ProductDetail1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    equipmentType?: string;
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    operatingDay?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    techStopNumber?: string;
    /** AlphaString_Length3To5|xs:string|minLength,maxLength */
    locationId?: Array<string>;
}
