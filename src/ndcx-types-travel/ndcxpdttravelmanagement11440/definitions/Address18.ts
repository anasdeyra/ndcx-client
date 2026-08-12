import { AddressCore5 } from "./AddressCore5";
import { AddressDetail5 } from "./AddressDetail5";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Address18 {
    /** AddressCore */
    AddressCore?: AddressCore5;
    /** AddressDetail */
    AddressDetail?: AddressDetail5;
}
