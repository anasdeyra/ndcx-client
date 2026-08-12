import { TariffInfo3 } from "./TariffInfo3";
import { ChargeDetails3 } from "./ChargeDetails3";

/**
 * surchargePeriodTariff
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SurchargePeriodTariff {
    /** tariffInfo */
    tariffInfo?: TariffInfo3;
    /** chargeDetails[] */
    chargeDetails?: Array<ChargeDetails3>;
}
