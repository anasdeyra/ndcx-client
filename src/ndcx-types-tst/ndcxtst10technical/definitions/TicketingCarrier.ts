import { Carrier } from "./Carrier";

/**
 * ticketingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface TicketingCarrier {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** carrier */
    carrier?: Carrier;
}
