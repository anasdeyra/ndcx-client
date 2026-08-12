
/**
 * ruleText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RuleText {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    textType?: string;
    /** AlphaNumericString_Length1To55|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
