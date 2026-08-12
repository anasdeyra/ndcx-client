
/**
 * additionalFareDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface AdditionalFareDetails {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    rateClass?: string;
    /** AlphaNumericString_Length1To64|xs:string|minLength,maxLength */
    ticketDesignator?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    pricingGroup?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    secondRateClass?: Array<string>;
}
