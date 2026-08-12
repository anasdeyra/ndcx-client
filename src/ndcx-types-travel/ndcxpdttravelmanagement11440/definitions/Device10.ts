import { GeospatialLocation7 } from "./GeospatialLocation7";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Device10 {
    /** TouchPointDeviceCodeType|TouchPointDeviceCodeContentType */
    DeviceCode?: string;
    /** TouchPointEventCodeType|xs:string */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation7;
}
