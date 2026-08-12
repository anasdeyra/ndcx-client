import { RoutePriceInformation } from "./RoutePriceInformation";
import { PassengerCategoryType } from "./PassengerCategoryType";
import { NumberOfPassengers } from "./NumberOfPassengers";

/** priceInfoGroup */
export interface PriceInfoGroup {
    /** routePriceInformation */
    routePriceInformation?: RoutePriceInformation;
    /** passengerCategoryType */
    passengerCategoryType?: PassengerCategoryType;
    /** numberOfPassengers */
    numberOfPassengers?: NumberOfPassengers;
}
