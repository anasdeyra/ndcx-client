import { GeospatialLocation6 } from "./GeospatialLocation6";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Device9 {
    /** TouchPointDeviceCodeType|TouchPointDeviceCodeContentType */
    DeviceCode?: string;
    /** TouchPointEventCodeType|TouchPointEventCodeContentType */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation6;
}
