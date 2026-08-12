import { TourTotalPrices } from "./TourTotalPrices";
import { RemainingAmountsDetails } from "./RemainingAmountsDetails";
import { TourDetailedPriceInfo } from "./TourDetailedPriceInfo";
import { PaymentInformation } from "./PaymentInformation";

/**
 * tourAccountDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TourAccountDetails {
    /** tourTotalPrices[] */
    tourTotalPrices?: Array<TourTotalPrices>;
    /** remainingAmountsDetails[] */
    remainingAmountsDetails?: Array<RemainingAmountsDetails>;
    /** tourDetailedPriceInfo[] */
    tourDetailedPriceInfo?: Array<TourDetailedPriceInfo>;
    /** paymentInformation[] */
    paymentInformation?: Array<PaymentInformation>;
}
