import { City5 } from "./City5";
import { Country7 } from "./Country7";
import { Device5 } from "./Device5";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PointOfSale5 {
    /** DateTimeType|xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City5;
    /** Country */
    Country?: Country7;
    /** Device */
    Device?: Device5;
}
