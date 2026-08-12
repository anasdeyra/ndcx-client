
/**
 * fareBasisDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FareBasisDetails2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    primaryCode?: string;
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    fareBasisCode?: string;
    /** AlphaNumericString_Length1To13|xs:string|minLength,maxLength */
    ticketDesignator?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    discTktDesignator?: string;
}
