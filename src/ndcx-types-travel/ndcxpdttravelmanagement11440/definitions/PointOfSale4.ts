import { City4 } from "./City4";
import { Country6 } from "./Country6";
import { Device4 } from "./Device4";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface PointOfSale4 {
    /** xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City4;
    /** Country */
    Country?: Country6;
    /** Device */
    Device?: Device4;
}
