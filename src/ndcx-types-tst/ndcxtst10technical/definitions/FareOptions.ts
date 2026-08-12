import { PricingTickInfo } from "./PricingTickInfo";
import { Corporate } from "./Corporate";
import { TicketingPriceScheme } from "./TicketingPriceScheme";
import { FeeIdDescription } from "./FeeIdDescription";
import { ConversionRate } from "./ConversionRate";
import { FormOfPaymentDetails } from "./FormOfPaymentDetails";
import { FrequentTravellerInfo } from "./FrequentTravellerInfo";
import { MonetaryCabinInfo } from "./MonetaryCabinInfo";

/** fareOptions */
export interface FareOptions {
    /** pricingTickInfo */
    pricingTickInfo?: PricingTickInfo;
    /** corporate[] */
    corporate?: Array<Corporate>;
    /** ticketingPriceScheme */
    ticketingPriceScheme?: TicketingPriceScheme;
    /** feeIdDescription */
    feeIdDescription?: FeeIdDescription;
    /** conversionRate */
    conversionRate?: ConversionRate;
    /** formOfPayment */
    formOfPayment?: FormOfPaymentDetails;
    /** frequentTravellerInfo */
    frequentTravellerInfo?: FrequentTravellerInfo;
    /** monetaryCabinInfo */
    monetaryCabinInfo?: MonetaryCabinInfo;
}
