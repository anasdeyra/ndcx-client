
/**
 * priorityDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PriorityDetails {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    priorityCode?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    tierLevel?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    tierDescription?: string;
}
