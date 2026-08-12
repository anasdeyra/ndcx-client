import { Station3 } from "./Station3";

/**
 * CollectionPointTax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface CollectionPointTax3 {
    /** xs:decimal */
    AirportAmount?: number;
    /** Station */
    Station?: Station3;
}
