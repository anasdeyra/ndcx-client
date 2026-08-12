import { EdmRecoId } from "./EdmRecoId";
import { EmdRecoAmounts } from "./EmdRecoAmounts";
import { EmdRecoPaxDetails } from "./EmdRecoPaxDetails";

/** emdRecommendation */
export interface EmdRecommendation {
    /** edmRecoId */
    edmRecoId?: EdmRecoId;
    /** emdRecoAmounts */
    emdRecoAmounts?: EmdRecoAmounts;
    /** emdRecoPaxDetails[] */
    emdRecoPaxDetails?: Array<EmdRecoPaxDetails>;
}
