import { Station1 } from "./Station1";

/**
 * CollectionPointTax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface CollectionPointTax1 {
    /** xs:decimal */
    AirportAmount?: number;
    /** Station */
    Station?: Station1;
}
