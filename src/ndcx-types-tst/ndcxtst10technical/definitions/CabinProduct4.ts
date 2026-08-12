
/**
 * cabinProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CabinProduct4 {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    rbd?: string;
    /** AlphaNumericString_Length0To1|xs:string|minLength,maxLength */
    bookingModifier?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    cabin?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    avlStatus?: string;
}
