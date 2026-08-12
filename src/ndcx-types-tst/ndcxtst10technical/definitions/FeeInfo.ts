import { DataTypeInformation } from "./DataTypeInformation";
import { DataInformation } from "./DataInformation";

/**
 * feeInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FeeInfo {
    /** dataTypeInformation */
    dataTypeInformation?: DataTypeInformation;
    /** dataInformation[] */
    dataInformation?: Array<DataInformation>;
}
