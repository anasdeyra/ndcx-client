import { AddressCore3 } from "./AddressCore3";
import { AddressDetail3 } from "./AddressDetail3";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Address12 {
    /** AddressCore */
    AddressCore?: AddressCore3;
    /** AddressDetail */
    AddressDetail?: AddressDetail3;
}
