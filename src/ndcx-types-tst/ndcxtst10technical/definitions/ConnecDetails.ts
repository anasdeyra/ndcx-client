
/**
 * connecDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ConnecDetails {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    routingInformation?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    connexType?: string;
}
