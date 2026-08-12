import { TariffInfo1 } from "./TariffInfo1";
import { ChargeDetails } from "./ChargeDetails";

/**
 * planCostInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PlanCostInfo {
    /** tariffInfo */
    tariffInfo?: TariffInfo1;
    /** chargeDetails[] */
    chargeDetails?: Array<ChargeDetails>;
}
