import { City3 } from "./City3";
import { Country5 } from "./Country5";
import { Device3 } from "./Device3";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface PointOfSale3 {
    /** xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City3;
    /** Country */
    Country?: Country5;
    /** Device */
    Device?: Device3;
}
