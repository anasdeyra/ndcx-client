import { FrequentTravellerInfo2 } from "./FrequentTravellerInfo2";
import { DiscountInformation } from "./DiscountInformation";
import { BookingClassInformation } from "./BookingClassInformation";

/**
 * frequentFlyerInformationGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FrequentFlyerInformationGroup {
    /** frequentTravellerInfo */
    frequentTravellerInfo?: FrequentTravellerInfo2;
    /** discountInformation */
    discountInformation?: DiscountInformation;
    /** bookingClassInformation */
    bookingClassInformation?: BookingClassInformation;
}
