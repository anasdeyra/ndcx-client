import { DataTypeInformation3 } from "./DataTypeInformation3";
import { DataInformation4 } from "./DataInformation4";

/**
 * carrierFeeSubcode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface CarrierFeeSubcode {
    /** dataTypeInformation */
    dataTypeInformation?: DataTypeInformation3;
    /** dataInformation[] */
    dataInformation?: Array<DataInformation4>;
}
