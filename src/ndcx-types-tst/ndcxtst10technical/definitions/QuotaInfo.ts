
/**
 * quotaInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface QuotaInfo {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    quotaCounterName?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    maxQuantity?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    availability?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    quotaReachedReplyStatus?: string;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    quotaReachedMsgNb?: string;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    quotaNotReachedMsgNb?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    counter?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    quotaType?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    quotaGrade?: string;
}
