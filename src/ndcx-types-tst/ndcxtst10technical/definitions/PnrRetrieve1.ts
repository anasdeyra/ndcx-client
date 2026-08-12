import { Settings } from "./Settings";
import { RetrievalFacts } from "./RetrievalFacts";

/** PNR_Retrieve */
export interface PnrRetrieve1 {
    /** settings */
    settings?: Settings;
    /** retrievalFacts */
    retrievalFacts?: RetrievalFacts;
}
