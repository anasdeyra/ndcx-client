import { TerminalInformation } from "./TerminalInformation";

/**
 * additionalTransportDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AdditionalTransportDetails {
    /** terminalInformation[] */
    terminalInformation?: Array<TerminalInformation>;
}
