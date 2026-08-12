
/**
 * dateAndTime
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface DateAndTime {
    /** Date_DDMMYY|xs:string|pattern */
    firstDate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    movementType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationIdentification?: string;
}
