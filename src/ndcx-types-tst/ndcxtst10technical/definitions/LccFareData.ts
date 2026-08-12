import { TariffInfo } from "./TariffInfo";
import { RateInformation } from "./RateInformation";

/**
 * lccFareData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface LccFareData {
    /** tariffInfo */
    tariffInfo?: TariffInfo;
    /** rateInformation */
    rateInformation?: RateInformation;
}
