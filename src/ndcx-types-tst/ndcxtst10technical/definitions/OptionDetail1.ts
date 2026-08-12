
/**
 * optionDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OptionDetail1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    updateIndicator?: string;
    /** AlphaNumericString_Length1To255|xs:string|minLength,maxLength */
    freetext?: Array<string>;
}
