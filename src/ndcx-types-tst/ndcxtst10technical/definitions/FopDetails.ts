
/**
 * fopDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FopDetails {
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopCode?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopMapTable?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopBillingCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fopStatus?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopEdiCode?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopReportingCode?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopPrintedCode?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    fopElecTicketingCode?: string;
}
