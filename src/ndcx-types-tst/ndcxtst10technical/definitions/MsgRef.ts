
/**
 * msgRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MsgRef {
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    retrievalReferenceNumber?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    authorCharacteristicIndicator?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    authorResponseCode?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    cardLevelResult?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    terminalType?: string;
}
