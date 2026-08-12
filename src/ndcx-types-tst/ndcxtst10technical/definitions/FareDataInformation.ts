import { FareDataMainInformation } from "./FareDataMainInformation";

/**
 * fareDataInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FareDataInformation {
    /** fareDataMainInformation */
    fareDataMainInformation?: FareDataMainInformation;
    /** fareDataSupInformation[] */
    fareDataSupInformation?: Array<FareDataMainInformation>;
}
