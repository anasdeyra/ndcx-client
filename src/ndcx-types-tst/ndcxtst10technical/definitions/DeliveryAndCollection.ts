import { AddressDeliveryCollection } from "./AddressDeliveryCollection";
import { PhoneNumber1 } from "./PhoneNumber1";

/** deliveryAndCollection */
export interface DeliveryAndCollection {
    /** addressDeliveryCollection */
    addressDeliveryCollection?: AddressDeliveryCollection;
    /** phoneNumber */
    phoneNumber?: PhoneNumber1;
}
