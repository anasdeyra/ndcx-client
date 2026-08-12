import { Ticket } from "./Ticket";

/**
 * ticketElement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface TicketElement {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** ticket */
    ticket?: Ticket;
    /** AlphaNumericString_Length1To127|xs:string|minLength,maxLength */
    printOptions?: string;
}
