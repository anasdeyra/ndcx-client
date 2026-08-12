import { SchemeIndicator } from "./SchemeIndicator";
import { TotalFare } from "./TotalFare";
import { CommissionInformation } from "./CommissionInformation";
import { TourInformation1 } from "./TourInformation1";
import { NegoReferences } from "./NegoReferences";

/**
 * negoDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface NegoDetails {
    /** schemeIndicator */
    schemeIndicator?: SchemeIndicator;
    /** negoSellingFare */
    negoSellingFare?: TotalFare;
    /** negoOtherFares[] */
    negoOtherFares?: Array<TotalFare>;
    /** commissionInformation */
    commissionInformation?: CommissionInformation;
    /** tourInformation */
    tourInformation?: TourInformation1;
    /** negoReferences[] */
    negoReferences?: Array<NegoReferences>;
}
