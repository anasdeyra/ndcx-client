import { LocationInfo1 } from "./LocationInfo1";
import { Address1 } from "./Address1";
import { OpeningHours } from "./OpeningHours";
import { Phone } from "./Phone";

/** pickupDropoffLocation */
export interface PickupDropoffLocation {
    /** locationInfo */
    locationInfo?: LocationInfo1;
    /** address */
    address?: Address1;
    /** openingHours[] */
    openingHours?: Array<OpeningHours>;
    /** phone[] */
    phone?: Array<Phone>;
}
