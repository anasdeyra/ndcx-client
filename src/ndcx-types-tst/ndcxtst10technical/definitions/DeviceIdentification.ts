
/**
 * deviceIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DeviceIdentification {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    address?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
}
