
/**
 * residentDisc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface ResidentDisc {
    /** AlphaString_Length2To2|xs:string|minLength,maxLength */
    idCardCode?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    idCardType?: string;
    /** NumericInteger_Length1To13|xs:integer|pattern */
    cardNumber?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    alphaCheck?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    zipCode?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    certificateNumber?: string;
}
