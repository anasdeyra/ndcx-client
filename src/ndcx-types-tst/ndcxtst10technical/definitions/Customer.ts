
/**
 * customer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Customer {
    /** AlphaString_Length2To2|xs:string|minLength,maxLength */
    companyId?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    cardType?: string;
    /** NumericInteger_Length1To13|xs:integer|pattern */
    cardNumber?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    cardCheck?: string;
    /** NumericInteger_Length2To2|xs:integer|pattern */
    owner?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    version?: string;
    /** AlphaNumericString_Length1To16|xs:string|minLength,maxLength */
    pinNumber?: string;
}
