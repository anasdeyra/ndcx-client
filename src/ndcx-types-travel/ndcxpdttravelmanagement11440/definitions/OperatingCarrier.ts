import { FlightNumber } from "./FlightNumber";
import { Disclosures } from "./Disclosures";

/**
 * OperatingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OperatingCarrier {
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** CarrierNameType|xsd:string|maxLength */
    Name?: string;
    /** FlightNumber */
    FlightNumber?: FlightNumber;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    ResBookDesigCode?: string;
    /** Disclosures */
    Disclosures?: Disclosures;
}
