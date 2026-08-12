import { City6 } from "./City6";
import { Country9 } from "./Country9";
import { Device9 } from "./Device9";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface PointOfSale6 {
    /** DateTimeType|xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City6;
    /** Country */
    Country?: Country9;
    /** Device */
    Device?: Device9;
}
