import { AnimalInformation } from "./AnimalInformation";
import { RoutePriceInformation } from "./RoutePriceInformation";

/** animalInfoGroup */
export interface AnimalInfoGroup {
    /** animalInformation */
    animalInformation?: AnimalInformation;
    /** animalRoutePrice */
    animalRoutePrice?: RoutePriceInformation;
}
