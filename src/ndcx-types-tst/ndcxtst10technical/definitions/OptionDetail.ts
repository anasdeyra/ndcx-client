
/**
 * optionDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface OptionDetail {
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    officeId?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    queue?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    category?: string;
    /** AlphaNumericString_Length1To200|xs:string|minLength,maxLength */
    freetext?: string;
}
