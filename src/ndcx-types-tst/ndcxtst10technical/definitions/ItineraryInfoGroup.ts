import { SailingDetails } from "./SailingDetails";
import { ShipDescription } from "./ShipDescription";
import { SailingLegCheckInInformation } from "./SailingLegCheckInInformation";
import { PassengerAssociation1 } from "./PassengerAssociation1";
import { PriceInfoGroup } from "./PriceInfoGroup";
import { VehicleInfoGroup } from "./VehicleInfoGroup";
import { ServiceInfoGroup } from "./ServiceInfoGroup";
import { AnimalInfoGroup } from "./AnimalInfoGroup";

/**
 * itineraryInfoGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ItineraryInfoGroup {
    /** sailingDetails */
    sailingDetails?: SailingDetails;
    /** shipDescription */
    shipDescription?: ShipDescription;
    /** sailingLegCheckInInformation */
    sailingLegCheckInInformation?: SailingLegCheckInInformation;
    /** passengerAssociation */
    passengerAssociation?: PassengerAssociation1;
    /** priceInfoGroup[] */
    priceInfoGroup?: Array<PriceInfoGroup>;
    /** vehicleInfoGroup[] */
    vehicleInfoGroup?: Array<VehicleInfoGroup>;
    /** serviceInfoGroup[] */
    serviceInfoGroup?: Array<ServiceInfoGroup>;
    /** animalInfoGroup[] */
    animalInfoGroup?: Array<AnimalInfoGroup>;
}
