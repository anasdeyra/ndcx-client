import { DepartureDateTime } from "./DepartureDateTime";
import { ArrivalDateTime } from "./ArrivalDateTime";
import { Stops1 } from "./Stops1";
import { Departure1 } from "./Departure1";
import { Arrival2 } from "./Arrival2";
import { OperatingCarrier1 } from "./OperatingCarrier1";
import { MarketingCarrier3 } from "./MarketingCarrier3";
import { Equipment2 } from "./Equipment2";
import { AddlBaggageInfo } from "./AddlBaggageInfo";

/**
 * SoldAirlineInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface SoldAirlineInfo {
    /** DepartureDateTime */
    DepartureDateTime?: DepartureDateTime;
    /** ArrivalDateTime */
    ArrivalDateTime?: ArrivalDateTime;
    /** Stops */
    Stops?: Stops1;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    InfoSource?: string;
    /** xs:string|minLength,maxLength */
    TourOperatorFlightID?: string;
    /** Departure */
    Departure?: Departure1;
    /** Arrival */
    Arrival?: Arrival2;
    /** OperatingCarrier */
    OperatingCarrier?: OperatingCarrier1;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier3;
    /** Equipment[] */
    Equipment?: Array<Equipment2>;
    /** IATA_CodeType|xs:string|pattern */
    Status?: string;
    /** xs:string */
    SeatNumber?: string;
    /** TicketedBaggageAllowance */
    TicketedBaggageAllowance?: AddlBaggageInfo;
}
