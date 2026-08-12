import { Uom } from "./Uom";

/**
 * FlightDistance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FlightDistance {
    /** xsd:positiveInteger */
    Value?: string;
    /** UOM */
    UOM?: Uom;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    Application?: string;
}
