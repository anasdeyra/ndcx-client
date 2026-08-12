import { AddressCore1 } from "./AddressCore1";
import { AddressDetail1 } from "./AddressDetail1";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Address6 {
    /** AddressCore */
    AddressCore?: AddressCore1;
    /** AddressDetail */
    AddressDetail?: AddressDetail1;
}
