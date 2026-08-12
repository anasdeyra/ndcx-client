
/**
 * internalIdDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InternalIdDetails {
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    inhouseId?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    type?: string;
}
