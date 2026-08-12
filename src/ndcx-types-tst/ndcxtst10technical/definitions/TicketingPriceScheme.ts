
/**
 * ticketingPriceScheme
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TicketingPriceScheme {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    referenceNumber?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    name?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** AlphaNumericString_Length1To250|xs:string|minLength,maxLength */
    description?: string;
}
