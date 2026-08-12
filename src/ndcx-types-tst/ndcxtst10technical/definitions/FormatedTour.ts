
/**
 * formatedTour
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface FormatedTour {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    productId?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    year?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyId?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    approvalCode?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    partyId?: string;
}
