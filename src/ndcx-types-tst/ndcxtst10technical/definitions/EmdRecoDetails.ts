import { EmdReference } from "./EmdReference";
import { SrvCoverageRef } from "./SrvCoverageRef";
import { EmdRecoAmounts } from "./EmdRecoAmounts";
import { EmdError } from "./EmdError";

/** emdRecoDetails */
export interface EmdRecoDetails {
    /** emdReference */
    emdReference?: EmdReference;
    /** srvCoverageRef */
    srvCoverageRef?: SrvCoverageRef;
    /** emdDetailAmounts */
    emdDetailAmounts?: EmdRecoAmounts;
    /** emdError */
    emdError?: EmdError;
}
