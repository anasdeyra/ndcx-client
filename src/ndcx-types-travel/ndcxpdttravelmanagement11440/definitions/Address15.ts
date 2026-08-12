import { AddressCore4 } from "./AddressCore4";
import { AddressDetail4 } from "./AddressDetail4";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Address15 {
    /** AddressCore */
    AddressCore?: AddressCore4;
    /** AddressDetail */
    AddressDetail?: AddressDetail4;
}
