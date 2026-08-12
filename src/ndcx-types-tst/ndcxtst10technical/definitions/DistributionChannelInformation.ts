import { DistributionChannel } from "./DistributionChannel";

/**
 * distributionChannelInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DistributionChannelInformation {
    /** AlphaNumericString_Length8To8|xs:string|minLength,maxLength */
    terminalID?: string;
    /** distributionChannel */
    distributionChannel?: DistributionChannel;
}
