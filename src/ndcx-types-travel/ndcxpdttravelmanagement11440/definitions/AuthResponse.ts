import { Status6 } from "./Status6";
import { Pin1 } from "./Pin1";
import { AuthAccount1 } from "./AuthAccount1";
import { Device8 } from "./Device8";

/**
 * AuthResponse
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AuthResponse {
    /** Status */
    Status?: Status6;
    /** PIN */
    PIN?: Pin1;
    /** ShortDescSimpleType|xs:string|maxLength */
    PoolQuestion?: string;
    /** AuthAccount */
    AuthAccount?: AuthAccount1;
    /** Device */
    Device?: Device8;
    /** xs:string */
    OriginalTransactionID?: string;
}
