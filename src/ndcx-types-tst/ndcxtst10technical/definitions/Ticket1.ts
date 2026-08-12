
/**
 * ticket
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Ticket1 {
    /** AlphaString_Length2To2|xs:string|minLength,maxLength */
    indicator?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    officeId?: string;
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    freetext?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    transactionFlag?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    electronicTicketFlag?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    airlineCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    queueNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    queueCategory?: string;
    /** AlphaNumericString_Length7To7|xs:string|minLength,maxLength */
    sitaAddress?: Array<string>;
}
