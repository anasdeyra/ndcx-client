import { GeospatialLocation3 } from "./GeospatialLocation3";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Device3 {
    /** CodeType|xs:token */
    DeviceCode?: string;
    /** CodeType|xs:token */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation3;
}
