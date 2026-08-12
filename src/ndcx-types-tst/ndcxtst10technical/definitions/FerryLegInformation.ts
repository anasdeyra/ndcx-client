import { FerryProviderInformation } from "./FerryProviderInformation";
import { ItineraryInfoGroup } from "./ItineraryInfoGroup";
import { AccomodationPackageInfoGroup } from "./AccomodationPackageInfoGroup";
import { BookingNumberInformation } from "./BookingNumberInformation";

/**
 * ferryLegInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FerryLegInformation {
    /** ferryProviderInformation */
    ferryProviderInformation?: FerryProviderInformation;
    /** itineraryInfoGroup */
    itineraryInfoGroup?: ItineraryInfoGroup;
    /** accomodationPackageInfoGroup[] */
    accomodationPackageInfoGroup?: Array<AccomodationPackageInfoGroup>;
    /** bookingNumberInformation */
    bookingNumberInformation?: BookingNumberInformation;
}
