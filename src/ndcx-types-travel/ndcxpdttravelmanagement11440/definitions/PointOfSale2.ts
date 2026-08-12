import { City2 } from "./City2";
import { Country3 } from "./Country3";
import { Device2 } from "./Device2";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface PointOfSale2 {
    /** xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City2;
    /** Country */
    Country?: Country3;
    /** Device */
    Device?: Device2;
}
