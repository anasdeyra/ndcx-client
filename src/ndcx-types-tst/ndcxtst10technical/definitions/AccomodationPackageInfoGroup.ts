import { PackageCode } from "./PackageCode";
import { HotelInformation } from "./HotelInformation";
import { BookingDate } from "./BookingDate";
import { AreaCodeInfo } from "./AreaCodeInfo";
import { NumberOfPassengers } from "./NumberOfPassengers";
import { RoutePriceInformation } from "./RoutePriceInformation";
import { RoomInfoGroup } from "./RoomInfoGroup";

/**
 * accomodationPackageInfoGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AccomodationPackageInfoGroup {
    /** packageCode */
    packageCode?: PackageCode;
    /** hotelInformation */
    hotelInformation?: HotelInformation;
    /** hotelCheckInInformation */
    hotelCheckInInformation?: BookingDate;
    /** areaCodeInfo */
    areaCodeInfo?: AreaCodeInfo;
    /** numberOfNights */
    numberOfNights?: NumberOfPassengers;
    /** hotelItemPrice */
    hotelItemPrice?: RoutePriceInformation;
    /** roomInfoGroup[] */
    roomInfoGroup?: Array<RoomInfoGroup>;
}
