import { FareDataMainInformation } from "./FareDataMainInformation";

/**
 * amountDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface AmountDetails {
    /** fareDataMainInformation */
    fareDataMainInformation?: FareDataMainInformation;
    /** fareDataSupInformation[] */
    fareDataSupInformation?: Array<FareDataMainInformation>;
}
