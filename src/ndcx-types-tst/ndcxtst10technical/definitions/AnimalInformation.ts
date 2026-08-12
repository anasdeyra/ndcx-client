import { DataTypeInformation2 } from "./DataTypeInformation2";
import { DataInformation2 } from "./DataInformation2";

/**
 * animalInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AnimalInformation {
    /** dataTypeInformation */
    dataTypeInformation?: DataTypeInformation2;
    /** dataInformation */
    dataInformation?: DataInformation2;
}
