import { GeospatialLocation8 } from "./GeospatialLocation8";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Device11 {
    /** TouchPointDeviceCodeType|TouchPointDeviceCodeContentType */
    DeviceCode?: string;
    /** TouchPointEventCodeType|xs:string */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation8;
}
