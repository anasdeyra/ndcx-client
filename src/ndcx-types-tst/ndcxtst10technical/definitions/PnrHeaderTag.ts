import { StatusInformation1 } from "./StatusInformation1";

/**
 * pnrHeaderTag
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PnrHeaderTag {
    /** statusInformation[] */
    statusInformation?: Array<StatusInformation1>;
}
