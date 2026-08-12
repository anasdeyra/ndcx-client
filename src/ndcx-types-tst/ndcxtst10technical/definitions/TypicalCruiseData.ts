import { SailingShipInformation } from "./SailingShipInformation";
import { SailingProviderInformation } from "./SailingProviderInformation";
import { SailingPortsInformation } from "./SailingPortsInformation";
import { SailingDateInformation } from "./SailingDateInformation";
import { PassengerInfo } from "./PassengerInfo";
import { BookingDetails } from "./BookingDetails";
import { BookingDate } from "./BookingDate";
import { SailingGroupInformation } from "./SailingGroupInformation";

/**
 * typicalCruiseData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TypicalCruiseData {
    /** sailingShipInformation */
    sailingShipInformation?: SailingShipInformation;
    /** sailingProviderInformation */
    sailingProviderInformation?: SailingProviderInformation;
    /** sailingPortsInformation */
    sailingPortsInformation?: SailingPortsInformation;
    /** sailingDateInformation */
    sailingDateInformation?: SailingDateInformation;
    /** passengerInfo[] */
    passengerInfo?: Array<PassengerInfo>;
    /** bookingDetails */
    bookingDetails?: BookingDetails;
    /** bookingDate */
    bookingDate?: BookingDate;
    /** sailingGroupInformation */
    sailingGroupInformation?: SailingGroupInformation;
}
