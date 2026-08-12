import { BrowserProperties } from "./BrowserProperties";
import { FreeFlowBrowserData } from "./FreeFlowBrowserData";

/** browserData */
export interface BrowserData {
    /** browserProperties */
    browserProperties?: BrowserProperties;
    /** freeFlowBrowserData[] */
    freeFlowBrowserData?: Array<FreeFlowBrowserData>;
}
