import { ResponsibilityInformation1 } from "./ResponsibilityInformation1";
import { QueueingInformation } from "./QueueingInformation";
import { SecondRpInformation1 } from "./SecondRpInformation1";

/**
 * securityInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SecurityInformation1 {
    /** responsibilityInformation */
    responsibilityInformation?: ResponsibilityInformation1;
    /** queueingInformation */
    queueingInformation?: QueueingInformation;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    cityCode?: string;
    /** secondRpInformation */
    secondRpInformation?: SecondRpInformation1;
}
