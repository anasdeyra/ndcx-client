import { GeospatialLocation1 } from "./GeospatialLocation1";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Device1 {
    /** TouchPointDeviceCodeType|TouchPointDeviceCodeContentType */
    DeviceCode?: string;
    /** TouchPointEventCodeType|TouchPointEventCodeContentType */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation1;
}
