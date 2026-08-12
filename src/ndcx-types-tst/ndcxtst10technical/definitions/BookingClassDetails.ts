
/**
 * bookingClassDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface BookingClassDetails {
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    designator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    availabilityStatus?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    specialService?: string;
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    option?: Array<string>;
}
