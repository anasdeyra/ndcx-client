import { Ticket1 } from "./Ticket1";

/**
 * ticketElement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TicketElement1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** ticket */
    ticket?: Ticket1;
    /** AlphaNumericString_Length1To127|xs:string|minLength,maxLength */
    printOptions?: string;
}
