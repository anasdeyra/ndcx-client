import { ErrorSection } from "./ErrorSection";
import { ProcessStatus } from "./ProcessStatus";

/** Security_SignOutReply */
export interface SecuritySignOutReply {
    /** errorSection */
    errorSection?: ErrorSection;
    /** processStatus */
    processStatus?: ProcessStatus;
}
