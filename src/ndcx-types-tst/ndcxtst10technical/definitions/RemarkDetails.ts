
/**
 * remarkDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RemarkDetails {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freetext?: string;
}
