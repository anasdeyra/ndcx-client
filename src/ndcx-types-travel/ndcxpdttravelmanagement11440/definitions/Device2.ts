import { GeospatialLocation2 } from "./GeospatialLocation2";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Device2 {
    /** CodeType|xs:token */
    DeviceCode?: string;
    /** CodeType|xs:token */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation2;
}
