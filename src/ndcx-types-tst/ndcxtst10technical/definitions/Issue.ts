
/**
 * issue
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Issue {
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    airlineCode?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    documentNumber?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    documentCD?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    coupon1?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    coupon2?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    coupon3?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    coupon4?: string;
    /** NumericInteger_Length2To2|xs:integer|pattern */
    lastConjunction?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    exchangeDocumentCD?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    lastConjunction1?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    lastConjunction2?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    lastConjunction3?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    lastConjunction4?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    cityCode?: string;
    /** Date_DDMMYY|xs:string|pattern */
    dateOfIssue?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    iataNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** NumericDecimal_Length1To10|xs:decimal */
    amount?: number;
}
