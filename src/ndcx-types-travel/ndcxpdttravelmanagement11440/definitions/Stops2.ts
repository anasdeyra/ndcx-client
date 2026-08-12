import { StopLocations1 } from "./StopLocations1";

/**
 * Stops
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Stops2 {
    /** xs:long */
    StopQuantity?: number;
    /** StopLocations */
    StopLocations?: StopLocations1;
}
