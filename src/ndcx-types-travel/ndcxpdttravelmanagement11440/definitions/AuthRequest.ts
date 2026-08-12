import { Status5 } from "./Status5";
import { Challenge } from "./Challenge";
import { Associations4 } from "./Associations4";
import { AuthAccount1 } from "./AuthAccount1";
import { Device7 } from "./Device7";

/** AuthRequest */
export interface AuthRequest {
    /** Status */
    Status?: Status5;
    /** Challenge */
    Challenge?: Challenge;
    /** Associations */
    Associations?: Associations4;
    /** AuthAccount */
    AuthAccount?: AuthAccount1;
    /** Device */
    Device?: Device7;
    /** xs:string */
    OriginalTransactionID?: string;
}
