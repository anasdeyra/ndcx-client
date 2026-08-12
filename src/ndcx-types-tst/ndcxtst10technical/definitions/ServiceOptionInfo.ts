import { DataTypeInformation1 } from "./DataTypeInformation1";
import { DataInformation1 } from "./DataInformation1";

/**
 * serviceOptionInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ServiceOptionInfo {
    /** dataTypeInformation */
    dataTypeInformation?: DataTypeInformation1;
    /** dataInformation[] */
    dataInformation?: Array<DataInformation1>;
}
