import { FlightNumber1 } from "./FlightNumber1";
import { Disclosures1 } from "./Disclosures1";

/**
 * OperatingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface OperatingCarrier2 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** CarrierNameType|xs:string|maxLength */
    Name?: string;
    /** FlightNumber */
    FlightNumber?: FlightNumber1;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ResBookDesigCode?: string;
    /** Disclosures */
    Disclosures?: Disclosures1;
}
