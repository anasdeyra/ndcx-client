import { NameDetails } from "./NameDetails";
import { AddressInfo } from "./AddressInfo";
import { PhoneNumber } from "./PhoneNumber";

/** subscriberAddressSection */
export interface SubscriberAddressSection {
    /** nameDetails */
    nameDetails?: NameDetails;
    /** addressInfo */
    addressInfo?: AddressInfo;
    /** phoneNumber */
    phoneNumber?: PhoneNumber;
}
