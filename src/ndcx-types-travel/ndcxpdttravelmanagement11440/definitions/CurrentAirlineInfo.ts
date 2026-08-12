import { DepartureDateTime1 } from "./DepartureDateTime1";
import { ArrivalDateTime1 } from "./ArrivalDateTime1";
import { Stops2 } from "./Stops2";
import { Departure1 } from "./Departure1";
import { Arrival2 } from "./Arrival2";
import { OperatingCarrier2 } from "./OperatingCarrier2";
import { MarketingCarrier3 } from "./MarketingCarrier3";
import { Equipment2 } from "./Equipment2";
import { AddlBaggageInfo } from "./AddlBaggageInfo";

/**
 * CurrentAirlineInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CurrentAirlineInfo {
    /** DepartureDateTime */
    DepartureDateTime?: DepartureDateTime1;
    /** ArrivalDateTime */
    ArrivalDateTime?: ArrivalDateTime1;
    /** Stops */
    Stops?: Stops2;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    InfoSource?: string;
    /** xs:string|minLength,maxLength */
    TourOperatorFlightID?: string;
    /** Departure */
    Departure?: Departure1;
    /** Arrival */
    Arrival?: Arrival2;
    /** OperatingCarrier */
    OperatingCarrier?: OperatingCarrier2;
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
