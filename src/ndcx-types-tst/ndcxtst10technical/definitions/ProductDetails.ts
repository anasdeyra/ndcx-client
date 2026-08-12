
/**
 * productDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ProductDetails {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    flightNumber?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    bookingClass?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    operationalSuffix?: string;
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    modifier?: Array<string>;
}
