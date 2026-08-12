import { City7 } from "./City7";
import { Country10 } from "./Country10";
import { Device10 } from "./Device10";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PointOfSale7 {
    /** DateTimeType|xs:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City7;
    /** Country */
    Country?: Country10;
    /** Device */
    Device?: Device10;
}
