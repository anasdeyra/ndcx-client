import { EmdPaxReference } from "./EmdPaxReference";
import { EmdRecoAmounts } from "./EmdRecoAmounts";
import { EmdRecoDetails } from "./EmdRecoDetails";

/** emdRecoPaxDetails */
export interface EmdRecoPaxDetails {
    /** emdPaxReference */
    emdPaxReference?: EmdPaxReference;
    /** emdPaxAmounts */
    emdPaxAmounts?: EmdRecoAmounts;
    /** emdRecoDetails[] */
    emdRecoDetails?: Array<EmdRecoDetails>;
}
