import { TariffInfo2 } from "./TariffInfo2";
import { RateInformation1 } from "./RateInformation1";
import { ChargeDetails1 } from "./ChargeDetails1";

/**
 * tariffDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TariffDetails {
    /** tariffInfo */
    tariffInfo?: TariffInfo2;
    /** rateInformation */
    rateInformation?: RateInformation1;
    /** chargeDetails[] */
    chargeDetails?: Array<ChargeDetails1>;
}
