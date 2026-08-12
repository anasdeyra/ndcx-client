import { Application1 } from "./Application1";

/**
 * FlightMileage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FlightMileage {
    /** xsd:positiveInteger */
    Value?: string;
    /** Application */
    Application?: Application1;
}
