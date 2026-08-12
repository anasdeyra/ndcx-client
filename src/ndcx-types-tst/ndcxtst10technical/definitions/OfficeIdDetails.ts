import { OfficeIdInformation } from "./OfficeIdInformation";
import { NbOfUnits } from "./NbOfUnits";
import { UidOption } from "./UidOption";
import { PricingTickInfo } from "./PricingTickInfo";
import { CorporateFareInfo } from "./CorporateFareInfo";
import { TravelFlightInfo1 } from "./TravelFlightInfo1";
import { AirlineDistributionDetails } from "./AirlineDistributionDetails";

/** officeIdDetails */
export interface OfficeIdDetails {
    /** officeIdInformation */
    officeIdInformation?: OfficeIdInformation;
    /** nbOfUnits */
    nbOfUnits?: NbOfUnits;
    /** uidOption */
    uidOption?: UidOption;
    /** pricingTickInfo */
    pricingTickInfo?: PricingTickInfo;
    /** corporateFareInfo */
    corporateFareInfo?: CorporateFareInfo;
    /** travelFlightInfo */
    travelFlightInfo?: TravelFlightInfo1;
    /** airlineDistributionDetails[] */
    airlineDistributionDetails?: Array<AirlineDistributionDetails>;
}
