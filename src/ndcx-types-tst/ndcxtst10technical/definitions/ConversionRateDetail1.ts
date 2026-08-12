
/**
 * conversionRateDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ConversionRateDetail1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    conversionType?: string;
    /** AlphaString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length0To18|xs:string|minLength,maxLength */
    rate?: string;
    /** AlphaNumericString_Length0To18|xs:string|minLength,maxLength */
    convertedAmountLink?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    taxQualifier?: string;
}
