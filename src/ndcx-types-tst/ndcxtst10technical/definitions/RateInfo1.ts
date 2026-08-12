import { TariffInfo2 } from "./TariffInfo2";
import { RateInformation2 } from "./RateInformation2";
import { ChargeDetails2 } from "./ChargeDetails2";

/**
 * rateInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RateInfo1 {
    /** tariffInfo */
    tariffInfo?: TariffInfo2;
    /** rateInformation */
    rateInformation?: RateInformation2;
    /** chargeDetails[] */
    chargeDetails?: Array<ChargeDetails2>;
}
