
/**
 * offerDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface OfferDetails {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    reference?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    offerId?: string;
    /** AlphaNumericString_Length1To1000|xs:string|minLength,maxLength */
    uniqueOfferReference?: string;
}
