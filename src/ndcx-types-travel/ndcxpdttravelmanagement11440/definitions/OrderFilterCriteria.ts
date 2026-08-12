import { BookingRefFilterCriteria } from "./BookingRefFilterCriteria";
import { Order6 } from "./Order6";
import { PassengerFilterCriteria } from "./PassengerFilterCriteria";
import { PassengerGroupFilterCriteria } from "./PassengerGroupFilterCriteria";
import { PaymentFilterCriteria } from "./PaymentFilterCriteria";
import { TicketDocument1 } from "./TicketDocument1";
import { FlightFilterCriteria } from "./FlightFilterCriteria";

/**
 * OrderFilterCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface OrderFilterCriteria {
    /** BookingRefFilterCriteria */
    BookingRefFilterCriteria?: BookingRefFilterCriteria;
    /** Order */
    Order?: Order6;
    /** PassengerFilterCriteria */
    PassengerFilterCriteria?: PassengerFilterCriteria;
    /** PassengerGroupFilterCriteria */
    PassengerGroupFilterCriteria?: PassengerGroupFilterCriteria;
    /** PaymentFilterCriteria */
    PaymentFilterCriteria?: PaymentFilterCriteria;
    /** TicketDocument */
    TicketDocument?: TicketDocument1;
    /** FlightFilterCriteria */
    FlightFilterCriteria?: FlightFilterCriteria;
}
