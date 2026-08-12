
/**
 * securityInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface SecurityInfo {
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    creationDate?: string;
    /** AlphaNumericString_Length4To4|xs:string|minLength,maxLength */
    agentCode?: string;
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    officeId?: string;
}
