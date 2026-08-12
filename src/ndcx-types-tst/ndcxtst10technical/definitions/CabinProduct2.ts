
/**
 * cabinProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CabinProduct2 {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    rbd?: string;
    /** AMA_EDICodesetType_Length1|xs:string|pattern */
    bookingModifier?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    cabin?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    avlStatus?: string;
}
