import { Miscelaneous } from "./Miscelaneous";
import { PhoneNumber } from "./PhoneNumber";
import { SubstiteName } from "./SubstiteName";

/** contactDetails */
export interface ContactDetails {
    /** miscelaneous */
    miscelaneous?: Miscelaneous;
    /** phoneNumber */
    phoneNumber?: PhoneNumber;
    /** contactName */
    contactName?: SubstiteName;
}
