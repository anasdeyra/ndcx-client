import { Status3 } from "./Status3";
import { Pin } from "./Pin";
import { AuthAccount } from "./AuthAccount";
import { Device6 } from "./Device6";

/**
 * PIN_AuthAlertResponse
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PinAuthAlertResponse {
    /** Status */
    Status?: Status3;
    /** PIN */
    PIN?: Pin;
    /** ShortDescSimpleType|xs:string|maxLength */
    PoolQuestion?: string;
    /** AuthAccount */
    AuthAccount?: AuthAccount;
    /** Device */
    Device?: Device6;
    /** xs:string */
    OriginalTransactionID?: string;
}
