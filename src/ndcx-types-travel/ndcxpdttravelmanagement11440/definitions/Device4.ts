import { GeospatialLocation4 } from "./GeospatialLocation4";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Device4 {
    /** CodeType|xs:token */
    DeviceCode?: string;
    /** CodeType|xs:token */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation4;
}
