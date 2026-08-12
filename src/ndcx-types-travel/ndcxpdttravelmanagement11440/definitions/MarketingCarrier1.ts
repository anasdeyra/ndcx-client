import { FlightNumber } from "./FlightNumber";
import { ResBookDesigCode } from "./ResBookDesigCode";

/**
 * MarketingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface MarketingCarrier1 {
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** CarrierNameType|xsd:string|maxLength */
    Name?: string;
    /** FlightNumber */
    FlightNumber?: FlightNumber;
    /** ResBookDesigCode */
    ResBookDesigCode?: ResBookDesigCode;
}
