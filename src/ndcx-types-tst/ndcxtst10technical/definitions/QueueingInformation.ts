
/**
 * queueingInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface QueueingInformation {
    /** AlphaNumericString_Length1To24|xs:string|minLength,maxLength */
    queueingOfficeId?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    location?: string;
}
