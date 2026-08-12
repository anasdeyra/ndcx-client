import { GeospatialLocation } from "./GeospatialLocation";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Device {
    /** TouchPointDeviceCodeType|TouchPointDeviceCodeContentType */
    DeviceCode?: string;
    /** TouchPointEventCodeType|xs:string */
    TouchPointTrxCode?: string;
    /** GeospatialLocation */
    GeospatialLocation?: GeospatialLocation;
}
