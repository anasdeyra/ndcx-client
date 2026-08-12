import { GlobalMessageMarker } from "./GlobalMessageMarker";
import { ApplicationError1 } from "./ApplicationError1";
import { GlobalMessage } from "./GlobalMessage";

/** warningInfo */
export interface WarningInfo {
    /** globalMessageMarker */
    globalMessageMarker?: GlobalMessageMarker;
    /** applicationError */
    applicationError?: ApplicationError1;
    /** globalMessage */
    globalMessage?: GlobalMessage;
}
