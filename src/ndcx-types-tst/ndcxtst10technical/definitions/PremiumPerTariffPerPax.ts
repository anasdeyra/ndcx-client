import { TariffCodeInfo } from "./TariffCodeInfo";
import { ExtraPremium } from "./ExtraPremium";

/** premiumPerTariffPerPax */
export interface PremiumPerTariffPerPax {
    /** tariffCodeInfo */
    tariffCodeInfo?: TariffCodeInfo;
    /** tariffCodePerPaxAmount */
    tariffCodePerPaxAmount?: ExtraPremium;
}
