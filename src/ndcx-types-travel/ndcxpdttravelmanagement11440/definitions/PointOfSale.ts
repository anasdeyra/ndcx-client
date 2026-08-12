import { City } from "./City";
import { Country } from "./Country";
import { Device } from "./Device";

/**
 * PointOfSale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PointOfSale {
    /** DateTimeType|xsd:dateTime */
    RequestTime?: Date;
    /** TextType|xs:string */
    AgentDutyText?: string;
    /** City */
    City?: City;
    /** Country */
    Country?: Country;
    /** Device */
    Device?: Device;
}
