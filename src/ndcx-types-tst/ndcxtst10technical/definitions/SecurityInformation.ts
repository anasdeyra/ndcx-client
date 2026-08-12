import { ResponsibilityInformation } from "./ResponsibilityInformation";
import { QueueingInformation } from "./QueueingInformation";
import { SecondRpInformation } from "./SecondRpInformation";

/**
 * securityInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SecurityInformation {
    /** responsibilityInformation */
    responsibilityInformation?: ResponsibilityInformation;
    /** queueingInformation */
    queueingInformation?: QueueingInformation;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    cityCode?: string;
    /** secondRpInformation */
    secondRpInformation?: SecondRpInformation;
}
