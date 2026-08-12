
/**
 * fareElement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface FareElement {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    generalIndicator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    officeId?: Array<string>;
    /** AlphaNumericString_Length1To150|xs:string|minLength,maxLength */
    freetextLong?: string;
}
