import { ServiceInformation } from "./ServiceInformation";
import { NumberOfPassengers } from "./NumberOfPassengers";
import { RoutePriceInformation } from "./RoutePriceInformation";

/** serviceInfoGroup */
export interface ServiceInfoGroup {
    /** serviceInformation */
    serviceInformation?: ServiceInformation;
    /** numberOfServices */
    numberOfServices?: NumberOfPassengers;
    /** serviceRoutePrice */
    serviceRoutePrice?: RoutePriceInformation;
}
