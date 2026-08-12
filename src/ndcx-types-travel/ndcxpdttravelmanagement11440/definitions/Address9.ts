import { AddressCore2 } from "./AddressCore2";
import { AddressDetail2 } from "./AddressDetail2";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Address9 {
    /** AddressCore */
    AddressCore?: AddressCore2;
    /** AddressDetail */
    AddressDetail?: AddressDetail2;
}
