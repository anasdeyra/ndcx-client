
/**
 * queueDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface QueueDetail {
    /** NumericInteger_Length1To3|xs:integer|pattern */
    queueNum1?: string;
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    queueName?: string;
}
