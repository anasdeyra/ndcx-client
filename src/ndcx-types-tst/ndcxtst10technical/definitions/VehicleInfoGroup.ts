import { VehicleInformation1 } from "./VehicleInformation1";
import { NumberOfPassengers } from "./NumberOfPassengers";
import { RoutePriceInformation } from "./RoutePriceInformation";

/** vehicleInfoGroup */
export interface VehicleInfoGroup {
    /** vehicleInformation */
    vehicleInformation?: VehicleInformation1;
    /** numberOfBicycles */
    numberOfBicycles?: NumberOfPassengers;
    /** vehicleRoutePrice */
    vehicleRoutePrice?: RoutePriceInformation;
}
