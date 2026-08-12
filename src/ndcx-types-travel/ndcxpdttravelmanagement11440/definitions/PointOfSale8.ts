import { City8 } from "./City8";
import { Country12 } from "./Country12";
import { Device11 } from "./Device11";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PointOfSale8 {
    /** DateTimeType|xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City8;
    /** Country */
    Country?: Country12;
    /** Device */
    Device?: Device11;
}
