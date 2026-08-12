import { City1 } from "./City1";
import { Country2 } from "./Country2";
import { Device1 } from "./Device1";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface PointOfSale1 {
    /** DateTimeType|xs:dateTime */
    RequestDateTime?: Date;
    /** City */
    City?: City1;
    /** Country */
    Country?: Country2;
    /** Device */
    Device?: Device1;
}
