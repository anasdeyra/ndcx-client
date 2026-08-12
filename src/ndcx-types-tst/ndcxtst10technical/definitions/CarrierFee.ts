import { DataTypeInformation2 } from "./DataTypeInformation2";
import { DataInformation3 } from "./DataInformation3";

/**
 * carrierFee
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CarrierFee {
    /** dataTypeInformation */
    dataTypeInformation?: DataTypeInformation2;
    /** dataInformation[] */
    dataInformation?: Array<DataInformation3>;
}
