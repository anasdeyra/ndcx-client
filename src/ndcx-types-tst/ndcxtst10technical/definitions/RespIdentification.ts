
/**
 * respIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RespIdentification {
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    transacIdentifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    validationCode?: string;
    /** AlphaNumericString_Length6To9|xs:string|minLength,maxLength */
    banknetRefNumber?: string;
    /** AlphaNumericString_Length4To4|xs:string|minLength,maxLength */
    banknetDate?: string;
}
