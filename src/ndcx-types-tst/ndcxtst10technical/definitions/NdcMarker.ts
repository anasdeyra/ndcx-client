
/**
 * ndcMarker
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface NdcMarker {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    reference?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    offerId?: string;
    /** AlphaNumericString_Length1To99|xs:string|minLength,maxLength */
    offerItemId?: string;
    /** AlphaNumericString_Length1To200|xs:string|minLength,maxLength */
    offerSetId?: string;
}
