
/**
 * shipDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ShipDetails {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    name?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    cruiseLineCode?: string;
}
