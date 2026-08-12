import { FlightNumber1 } from "./FlightNumber1";
import { ResBookDesigCode1 } from "./ResBookDesigCode1";

/**
 * MarketingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface MarketingCarrier3 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** CarrierNameType|xs:string|maxLength */
    Name?: string;
    /** FlightNumber */
    FlightNumber?: FlightNumber1;
    /** ResBookDesigCode */
    ResBookDesigCode?: ResBookDesigCode1;
}
