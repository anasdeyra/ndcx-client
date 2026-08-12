
/**
 * tdsBlbData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TdsBlbData {
    /** NumericInteger_Length1To15|xs:integer|pattern */
    dataLength?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    dataType?: string;
    /** AlphaNumericString_Length1To99999|xs:string|minLength,maxLength */
    binaryData?: string;
}
