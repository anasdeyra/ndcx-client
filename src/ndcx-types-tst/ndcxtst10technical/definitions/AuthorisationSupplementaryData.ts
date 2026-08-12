import { MsgRef } from "./MsgRef";
import { RespIdentification } from "./RespIdentification";

/**
 * authorisationSupplementaryData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AuthorisationSupplementaryData {
    /** msgRef */
    msgRef?: MsgRef;
    /** respIdentification */
    respIdentification?: RespIdentification;
}
