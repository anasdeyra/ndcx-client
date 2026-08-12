import { TariffInformation } from "./TariffInformation";
import { AssociatedChargesInformation } from "./AssociatedChargesInformation";

/**
 * tourTotalPrices
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TourTotalPrices {
    /** tariffInformation[] */
    tariffInformation?: Array<TariffInformation>;
    /** associatedChargesInformation */
    associatedChargesInformation?: AssociatedChargesInformation;
}
